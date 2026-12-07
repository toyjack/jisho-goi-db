"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import TextInput from "@/components/common/TextInput";

interface FormData {
  midashi?: string;
}

function Jiruisho10Form() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, handleSubmit } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const params = new URLSearchParams({ midashi: data.midashi?.trim() ?? "" });
    router.push(`/jiruisho10/results?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextInput
        labelLeftUppon="見出語"
        labelRightBottom="含む文字で検索"
        placeholder="例：雷"
        name="midashi"
        register={register}
        defaultValue={searchParams.get("midashi") ?? ""}
      />
      <div className="pt-6 form-control w-full max-w-xs flex flex-col items-center justify-center">
        <button className="btn btn-wide btn-primary" type="submit">
          検索
        </button>
      </div>
    </form>
  );
}

export default Jiruisho10Form;
