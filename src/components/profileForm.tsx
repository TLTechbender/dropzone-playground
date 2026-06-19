import { useState } from "react";
import { FaGithub, FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import { ProfileFormInput } from "./profileFormInput";
import { useProfileFormInput } from "../assets/utils/useProfileFormInput";

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col items-center">
    <span className="text-sm font-bold">{value}</span>
    <span className="text-xs text-neutral-500">{label}</span>
  </div>
);

export const ProfileForm = () => {
  const [isEditing, setIsEditing] = useState(false);

  const { register, setValue, handleSubmit, watch, errors, onSubmit } =
    useProfileFormInput();

  const fullName = watch("fullName");
  const bio = watch("bio");
  const instagram = watch("instagram");
  const x = watch("x");
  const github = watch("github");

  const handleSave = handleSubmit((data) => {
    onSubmit(data);
    setIsEditing(false);
  });

  return (
    <div className="w-90 rounded-3xl bg-white shadow-lg overflow-hidden">
      <div className="relative h-36 pb-6">
        <ProfileFormInput
          type="file"
          name="backgroundPic"
          error={errors.backgroundPic}
          register={register}
          isEnabled={isEditing}
          setValue={setValue}
          unstyled
          variant="cover"
        />

        <button
          onClick={() => setIsEditing((prev) => !prev)}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow">
          <FaPlus
            className={`transition-transform ${isEditing ? "rotate-45" : ""}`}
          />
        </button>

        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-10">
          <div className="relative w-20 h-20 rounded-full border-4 border-white ">
            <ProfileFormInput
              type="file"
              name="profilePic"
              register={register}
              error={errors.profilePic}
              isEnabled={isEditing}
              setValue={setValue}
              unstyled
              variant="avatar"
            />
          </div>
        </div>
      </div>

      <div className="pt-14 px-5 pb-5">
        {isEditing ? (
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <ProfileFormInput
              type="text"
              name="fullName"
              label="Full Name"
              register={register}
              error={errors.fullName}
              isEnabled={isEditing}
            />
            <ProfileFormInput
              type="textarea"
              name="bio"
              label="Bio"
              register={register}
              error={errors.bio}
              isEnabled={isEditing}
            />

            <div className="flex justify-around rounded-xl bg-neutral-100 py-3">
              <Stat label="Likes" value="72.9K" />
              <Stat label="Posts" value="828" />
              <Stat label="Views" value="342.9K" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Social Connections
            </p>

            <ProfileFormInput
              type="text"
              name="instagram"
              register={register}
              error={errors.instagram}
              isEnabled={isEditing}
              inputIcon={<FaInstagram />}
            />
            <ProfileFormInput
              type="text"
              name="x"
              register={register}
              error={errors.x}
              isEnabled={isEditing}
              inputIcon={<FaXTwitter />}
            />
            <ProfileFormInput
              type="text"
              name="github"
              register={register}
              error={errors.github}
              isEnabled={isEditing}
              inputIcon={<FaGithub />}
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-black text-white py-4 font-semibold mt-2">
              Save Profile Changes
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-xl font-bold">{fullName}</h2>
            <p className="text-sm text-neutral-500">{bio}</p>

            <div className="flex justify-around w-full rounded-xl bg-neutral-100 py-3">
              <Stat label="Likes" value="72.9K" />
              <Stat label="Posts" value="828" />
              <Stat label="Views" value="342.9K" />
            </div>

            <div className="flex gap-6 mt-2 text-neutral-600 text-xl">
              {instagram && (
                <a href={instagram} target="_blank" rel="noreferrer">
                  <FaInstagram />
                </a>
              )}
              {x && (
                <a href={x} target="_blank" rel="noreferrer">
                  <FaXTwitter />
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noreferrer">
                  <FaGithub />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
