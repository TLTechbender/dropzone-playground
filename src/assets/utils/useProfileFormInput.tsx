import { useForm } from "react-hook-form";
import { formSchema, type FormSchemaValues } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";

export const useProfileFormInput = () => {
  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormSchemaValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "OluwaBrimz TLTechbender",
      bio: "Agba Dev Oko Omidan",
      instagram: "https://instagram.com/TLTechbender",
      x: "https://x.com/TLTechbender",
      github: "https://github.com/TLTechbender",
    },
  });
    
    console.log(errors)

  const onSubmit = (data: FormSchemaValues) => {
    console.log(data);
    console.log(errors);
  };

  return {
    register,
    setValue,
    getValues,
    handleSubmit,
    watch,
      errors,
    onSubmit
  };
};
