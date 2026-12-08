import { ClassForm } from "@/components/adm/ClassForm";

export default function NovaAulaPage() {
  return (
    <>
      <span className="rotulo">Nova aula</span>
      <h1 className="mt-4 mb-12 font-display text-display-m">Cadastrar aula</h1>
      <ClassForm id={null} initial={{ title: "", weekdays: "", time: "19:00", endTime: "20:00", biweekly: "false", active: "true" }} />
    </>
  );
}
