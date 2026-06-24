import { makeAutoObservable, runInAction } from "mobx";

export class EachTag {
  id: number;
  name: string;
  text: string;
  position: number;
  href: string = "";

  private readonly _allowedTags = ["p", "span", "h1", "h2", "h3", "b", "i", "a", "space", "tel"];

  constructor(id: number, name: string, text: string, position: number, href?: string) {
    this.id = id || Date.now();

    const normalized = String(name).trim().toLowerCase();
    this.name = this._allowedTags.includes(normalized) ? normalized : "p";

    this.text = text;
    this.position = position;
    this.href = href || "";

    makeAutoObservable(this);
  }
}

export class FormFair {
  id: number = 0;
  title_article: string = "";
  date_start: string = "";
  date_end: string = "";
  active: 0 | 1 = 1;
  img: string = "";
  img_file: File | null = null;
  tags: EachTag[] = [];
  new_fair: boolean = false;
  address: string = "";
  price?: number | null;

  action_fair: boolean = false;

  dragOverIndex: number | null = null;
  dragPosition: "top" | "bottom" | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setActionFair = (action: boolean) => runInAction(() => (this.action_fair = action));

  //eslint-disable-next-line
  setAnyField = (field: Record<string, any>) => {
    runInAction(() => {
      Object.entries(field).forEach(([key, value]) => {
        switch (key) {
          case "id":
            this.id = value;
            break;
          case "title_article":
            this.title_article = value;
            break;
          case "date_start":
            this.date_start = value as string;
            break;
          case "date_end":
            this.date_end = value as string;
            break;
          case "active":
            this.active = value;
            break;
          case "img":
            this.img = value;
            break;
          case "img_file":
            this.img_file = value;
            break;
          case "address":
            this.address = value;
            break;
          case "price":
            this.price = value;
            break;
          case "new_fair":
            this.new_fair = value;
            break;
          case "tags":
            this.tags = this.setTags(value);
            break;
        }
      });
    });
  };

  setDragIndicator = (index: number | null, position: "top" | "bottom" | null) => {
    this.dragOverIndex = index;
    this.dragPosition = position;
  };

  clearDragIndicator = () => {
    this.dragOverIndex = null;
    this.dragPosition = null;
  };

  moveTag = (fromIndex: number, toIndex: number) => {
    const updated = [...this.tags];

    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);

    updated.forEach((tag, index) => {
      tag.position = index + 1;
    });

    this.tags = updated;
  };

  updateTagField = (id: number, field: "text" | "href", value: string) => {
    const tag = this.tags.find((t) => t.id === id);
    if (!tag) return;

    runInAction(() => {
      tag[field] = value;
    });
  };
  //eslint-disable-next-line
  setTags = (tags: any[]) => {
    return tags
      .sort((a, b) => a.position - b.position)
      .map((tag) => new EachTag(tag.id, tag.tag, tag.text, tag.position, tag.href));
  };

  addTag = (name: string) => {
    runInAction(() => {
      const maxPosition = this.tags.length > 0 ? Math.max(...this.tags.map((t) => t.position)) : 0;

      const tag = new EachTag(Date.now(), name, "", maxPosition + 1);

      this.tags = [...this.tags, tag];
    });
  };

  removeTag = (id: number) => {
    runInAction(() => {
      this.tags = this.tags.filter((tag) => tag.id !== id);
    });
  };

  clear = () => {
    runInAction(() => {
      this.id = 0;
      this.title_article = "";
      this.date_start = "";
      this.date_end = "";
      this.active = 1;
      this.img = "";
      this.img_file = null;
      this.address = "";
      this.price = null;
      this.tags = [];
      this.action_fair = false;
    });
  };
}

export const formFairStore = new FormFair();
