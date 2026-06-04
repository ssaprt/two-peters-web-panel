import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { useImagePreview } from "../useImagePreview";
import { AddressTypes, addressUtils, DayTypes } from "@/stores/AddressesStore";
import { useForm } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { normalizePhone } from "@/utils/phoneNormalize";

// Default days array - memoized to prevent recreation
const DEFAULT_DAYS = Array.from({ length: 7 }, (_, i) => ({
  id: 0,
  day: i + 1,
  start: "10:00",
  end: "22:00",
  address_id: 0,
  day_off: 0 as const,
}));

export const useFormAddress = () => {
  const { file, preview, clear, change } = useImagePreview();
  const currentAddress = addressesContentState.CURRENT_ADDRESS;

  // Memoize default values to prevent recreation on every render
  const defaultValues = useMemo(() => {
    const mappedDays = currentAddress?.days?.map((day) => ({
      id: day.id,
      day: day.day,
      start: day.start,
      end: day.end,
      day_off: day.day_off,
      
    }));

    return {
      id: currentAddress?.id ?? 0,
      name: currentAddress?.name ?? "",
      general: currentAddress?.general ?? 0,
      active: currentAddress?.active ?? 1,
      city: currentAddress?.city ?? "",
      address: currentAddress?.address ?? "",
      description: currentAddress?.description ?? "",
      type_address: currentAddress?.type_address ?? "",
      phone_address: currentAddress?.phone_address ?? "",
      img_address: currentAddress?.img_address ?? "",
      fairs_ids: currentAddress?.fairs_ids ?? [],
      days: mappedDays && mappedDays.length > 0 ? mappedDays : DEFAULT_DAYS,
      timezone: currentAddress?.timezone ?? "",
      img_file: null as File | null,
      current_select_city: currentAddress?.timezone?.length || 0 ? true : false,
      toggler_needs_phone:
        currentAddress?.phone_address && currentAddress?.phone_address?.length ? true : false,
    };
  }, [currentAddress, addressesContentState.modal.openModal]);

  const dataForm = useForm<
    AddressTypes & { img_file: File | null; current_select_city: boolean; toggler_needs_phone: boolean }
  >({
    defaultValues,
    mode: "onSubmit",
  });

  // Combined effect for CURRENT_ADDRESS changes
  useEffect(() => {
    dataForm.reset(defaultValues);
    clear();
  }, [defaultValues, clear, addressesContentState.modal.openModal]);

  useEffect(() => {
    dataForm.setValue("img_file", file ?? null);
  }, [file]);

  useEffect(() => {
    const fairsIds = currentAddress?.fairs_ids ?? [];
    dataForm.setValue("fairs_ids", fairsIds);
  }, [currentAddress?.fairs_ids]);

  const onSubmit = (data: AddressTypes & { img_file: File | null; toggler_needs_phone: boolean }) => {
    const action = data.id === 0 ? "add-address" : "edit-address";
    const payload = {
      ...data,
      days: data.days as DayTypes[],
      new_address: data.id === 0,
      phone_address: data.toggler_needs_phone ? normalizePhone(data.phone_address) || "" : "",
    };
    addressUtils.setAddress(payload, action);
  };
  // onSubmit стабилен, так как addressUtils.setAddress не меняется

  return {
    dataForm,
    preview,
    clear,
    change,
    onSubmit,
    file,
  };
};
