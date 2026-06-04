import { universalServices } from "@/services/UniversalServices";
import { UsersPermissions } from "@/types/Permissions.interface";
import { addNotification } from "@/utils/addNotification";
import { makeAutoObservable, runInAction } from "mobx";
import { LoadableMixIn } from "./LoadableMixIn";
import { permissionsStore } from "./PermissionsStore";

export type VideoPageType = {
  id: number;
  title: string;
  mobile: string;
  video: string;
};

class VideoPage {
  id: number;
  title: string;
  mobile: string;
  video: string;

  constructor(data: VideoPageType) {
    this.id = data.id;
    this.title = data.title;
    this.mobile = data.mobile;
    this.video = data.video;

    makeAutoObservable(this);
  }
}

class VideoPagesStore {
  videoPages: VideoPage[] = [];
  //permissions - сделан геттером для реактивности
  get PERMISSIONS_VIDEO_PAGES(): UsersPermissions {
    return permissionsStore.getPermissions("video_pages");
  }
  path: string = "uploads/video_pages/";
  vievMethod: "smart" | "pc" = "pc";
  instanceLoadable = new LoadableMixIn(this);
  edit: boolean = false;
  loadingSaveData: boolean = false;

  selectedPage: VideoPage | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get dataCount() {
    return this.pages.length;
  }

  get getLoadingSaveData() {
    return this.loadingSaveData;
  }

  startLoad = () => {
    this.loadingSaveData = true;
  };

  stopLoad = () => {
    this.loadingSaveData = false;
  };

  get src() {
    return `${this.path}${this.selectedPage?.id}/${this.methodView === "pc" ? `video/${this.selectedPage?.video}` : `mobile/${this.selectedPage?.mobile}`}`;
  }

  async setData(): Promise<void> {
    try {
      const result = await universalServices.getData<{ pages: VideoPageType[] }>(
        "video-pages",
        "get-video-pages",
      );

      if (result.success && result.data?.pages) {
        runInAction(() => {
          this.videoPages = result.data!.pages.map(
            (page: VideoPageType) =>
              new VideoPage({
                id: page.id,
                title: page.title,
                video: page.video,
                mobile: page.mobile,
              }),
          );

          if (this.videoPages.length > 0) {
            this.selectedPage = this.videoPages[0];
          }
        });
      }
    } catch (error) {
      console.log(error);
    }
  }

  set setEdit(edit: boolean) {
    this.edit = edit;
  }

  get getStatusEdit(): boolean {
    return this.edit;
  }

  get selectList(): { [id: number]: string } {
    return Object.fromEntries(this.videoPages.map((page) => [page.id, page.title]));
  }

  get pages() {
    return this.videoPages;
  }

  get methodView() {
    return this.vievMethod;
  }

  setMethodView(method: "smart" | "pc") {
    this.vievMethod = method;
  }

  setSelectedPage(pageId: number | string) {
    if (typeof pageId === "string") {
      pageId = parseInt(pageId);
    }
    this.selectedPage = this.videoPages.find((page) => page.id === pageId) || null;
  }

  startloadingSaveData() {
    this.loadingSaveData = true;
  }

  stoploadingSaveData() {
    this.loadingSaveData = false;
    this.setEdit = false;
  }

  updatePage(data: VideoPageType) {
    const index = this.videoPages.findIndex((page) => page.id === data.id);
    if (index !== -1) {
      this.videoPages[index] = new VideoPage(data);
    }

    this.setSelectedPage(this.videoPages[index].id);
  }

  save = async (file: File | null, clear: () => void) => {
    this.startloadingSaveData();
    try {
      const fd = new FormData();
      if (file) {
        fd.append("file", file);
      }
      fd.append("id", this.selectedPage!.id.toString());
      fd.append("title", this.selectedPage!.title);
      fd.append(
        this.methodView === "pc" ? "videoPC" : "videoMobile",
        this.vievMethod === "pc" ? this.selectedPage!.video : this.selectedPage!.mobile,
      );

      const result = await universalServices.getData<{
        mobile: string;
        video: string;
        message?: string;
      }>("video-pages", "upload-video-page", fd);

      if (!result.success) {
        addNotification({
          type: "error",
          message: result.message || "Неизвестная ошибка при загрузке видео",
        });
        return;
      }

      if (result.data) {
        addNotification({
          type: "success",
          message: result.message,
        });

        this.updatePage({
          id: this.selectedPage!.id,
          title: this.selectedPage!.title,
          mobile: result.data?.mobile ?? this.selectedPage!.mobile,
          video: result.data?.video ?? this.selectedPage!.video,
        });

        clear();
      }
    } catch (error) {
      addNotification({
        type: "error",
        message:
          "При загрузке видео произошла ошибка" + (error instanceof Error ? error.message : String(error)),
      });
    } finally {
      this.stoploadingSaveData();
    }
  };

  clear = () => {
    this.videoPages = [];
  };
}

export const videoPagesStore = new VideoPagesStore();
