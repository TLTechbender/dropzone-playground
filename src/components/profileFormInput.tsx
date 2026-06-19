import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import type {
  FieldError,
  FieldErrorsImpl,
  FieldValues,
  Merge,
  Path,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import { FaPlus, FaUser, FaImage } from "react-icons/fa6";

type FormType = "text" | "email" | "file" | "textarea";

type ProfileFormInputProps<T extends FieldValues> = {
  type: FormType;
  name: Path<T>;
  register: UseFormRegister<T>;
  setValue?: UseFormSetValue<T>;
  isEnabled?: boolean;
  error?: FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
  label?: string;
  placeholder?: string;
  className?: string;
  inputIcon?: React.ReactNode;
  unstyled?: boolean;
  variant?: "avatar" | "cover";
};

export const ProfileFormInput = <T extends FieldValues>({
  type,
  name,
  register,
  error,
  label,
  isEnabled = true,
  setValue,
  placeholder,
  className = "",
  inputIcon,
  unstyled = false,
  variant = "avatar",
}: ProfileFormInputProps<T>) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (!setValue || acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];

      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(file);
      });

      setValue(name, file as T[Path<T>], {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [name, setValue],
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  const renderInput = () => {
    switch (type) {
      case "textarea":
        return (
          <textarea
            readOnly={!isEnabled}
            disabled={!isEnabled}
            rows={5}
            placeholder={placeholder}
            className={`w-full resize-none bg-transparent outline-none ${className}`}
            {...register(name)}
          />
        );

      case "file":
        if (!setValue) {
          return (
            <p className="text-red-500">File inputs require setValue prop.</p>
          );
        }

        if (!isEnabled) {
          if (!previewUrl) {
            return variant === "cover" ? (
              <div className="w-full h-full bg-sky-200 flex items-center justify-center">
                <FaImage className="text-sky-300 text-4xl" />
              </div>
            ) : (
              <div className="w-full h-full rounded-full bg-sky-100 flex items-center justify-center">
                <FaUser className="text-sky-300 text-3xl" />
              </div>
            );
          }

          return (
            <img
              src={previewUrl}
              alt={variant === "cover" ? "Cover photo" : "Profile picture"}
              className={`w-full h-full object-cover ${variant === "avatar" ? "rounded-full" : ""}`}
            />
          );
        }

        return (
          <div
            {...getRootProps()}
            className={`relative w-full h-full cursor-pointer ${className}`}>
            <input {...getInputProps()} />

            {previewUrl ? (
              <div className="relative w-full h-full">
                <img
                  src={previewUrl}
                  alt={variant === "cover" ? "Cover photo" : "Profile picture"}
                  className={`w-full h-full object-cover ${variant === "avatar" ? "rounded-full" : ""}`}
                />
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity
                    ${variant === "avatar" ? "rounded-full" : ""}
                    ${isDragActive ? "opacity-100 bg-black/50" : "opacity-0 hover:opacity-100 hover:bg-black/40"}`}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      open();
                    }}>
                    <FaPlus className="text-white text-lg" />
                  </button>
                  <span className="text-white text-xs mt-1">Replace</span>
                </div>
              </div>
            ) : variant === "cover" ? (
              <div className="w-full h-full bg-sky-200 flex flex-col items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    open();
                  }}>
                  <FaImage className="text-sky-400 text-4xl" />
                </button>
                <p className="text-sky-500 text-xs">
                  {isDragActive
                    ? "Drop it here"
                    : "Drag or click to upload cover"}
                </p>
              </div>
            ) : (
              <div className="w-full h-full rounded-full bg-sky-100 flex flex-col items-center justify-center gap-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    open();
                  }}>
                  <FaUser className="text-sky-300 text-3xl" />
                </button>
                <FaPlus className="text-sky-400 text-xs" />
              </div>
            )}
          </div>
        );

      default:
        return (
          <input
            readOnly={!isEnabled}
            disabled={!isEnabled}
            type={type}
            placeholder={placeholder}
            className={`w-full bg-transparent outline-none ${className}`}
            {...register(name)}
          />
        );
    }
  };

  return (
    <>
      {label && (
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-neutral-500">
          {label}
        </label>
      )}

      {unstyled ? (
        <div className="w-full h-full">{renderInput()}</div>
      ) : (
        <div
          className={`flex items-start gap-3 rounded-xl bg-neutral-100 ${type !== "file" && "px-4 py-4"}`}>
          {inputIcon && (
            <div className="shrink-0 text-neutral-700">{inputIcon}</div>
          )}
          <div className="flex-1">{renderInput()}</div>
        </div>
      )}

      {error && (
        <p className="mt-2 text-sm text-red-500">{error.message as string}</p>
      )}
    </>
  );
};
