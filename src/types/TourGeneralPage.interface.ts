type ImageFileType = {
  id: number;
  image: string;
};

export type ImageWithCaption = ImageFileType & {
  caption: string;
};

export type ImageOnly = ImageFileType & {
  image: string;
};

export interface ContentBlock {
  textTop: string;

  firstPair: [ImageWithCaption, ImageWithCaption];

  textMiddle: string;

  secondPair: [ImageWithCaption, ImageWithCaption];

  textBottom: string;

  finalImage: ImageOnly;
}
