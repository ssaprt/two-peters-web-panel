import { makeAutoObservable } from "mobx";
import { VideoPageType } from "../VideoPages";

class VideoPagesConyentState {
  id: number = 0;
  title: string = "";
  file: File | null = null;
  preview: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  init = (data: VideoPageType) => {
    this.id = data.id;
    this.title = data.title;
  };

  setFile = (file: File) => (this.file = file);
  clearFile = () => {
    this.file = null;
    this.preview = null;
  };
}

export const videoPagesContentState = new VideoPagesConyentState();
