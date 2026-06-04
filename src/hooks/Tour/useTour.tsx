import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { toursUtils } from "@/stores/ToursStore";
import { normalizePhone } from "@/utils/phoneNormalize";

export const useTour = () => {
  const onSave = () => {
    tourContentState.clearErrors();
    let countErrors: number = 0;
    if (tourContentState.tour.images.length === 0) {
      tourContentState.setError("Добавьте хотя бы одно фото\\видео");
      countErrors += 1;
    }

    if (tourContentState.tour.blocks.filter((block) => block.type === "tour").length === 0) {
      tourContentState.setError("Добавьте хотя бы один сэт посещений");
      countErrors += 1;
    }

    if (tourContentState.tour.title.length === 0) {
      tourContentState.setError("Отсутствует название тура!!!");
      countErrors += 1;
    }

    if (tourContentState.tour.address.length === 0) {
      tourContentState.setError("Не указано место проведения");
      countErrors += 1;
    }

    const phoneRegex: RegExp = /^\+7[0-9]{10}$/;
    const phone = normalizePhone(
      tourContentState.tour.blocks.filter((block) => block.type === "booking")[0].data.phone,
    );
    if (!phoneRegex.test(phone || "")) {
      tourContentState.setError("Номер телефона не валиден");
      countErrors += 1;
    } else {
      tourContentState.setBooking(phone || "");
    }

    if (countErrors > 0) {
      tourContentState.pushErrors();
      return;
    }

    toursUtils.setTour(tourContentState, tourContentState.tour.id === "0" ? "add-tour" : "edit-tour");
  };

  return onSave;
};
