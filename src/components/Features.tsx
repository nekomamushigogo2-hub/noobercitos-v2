import { Card } from "@/components/ui/card";
import { Users, Calendar, Building2, Download } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Consulta por profesor",
    description:
      "Encuentra el historial completo de cualquier docente con sus materias y horas asignadas.",
  },
  {
    icon: Calendar,
    title: "Historial por semestre",
    description:
      "Filtra por rango de períodos académicos y compara la carga entre semestres.",
  },
  {
    icon: Building2,
    title: "Agrupación por departamento",
    description:
      "Visualiza la distribución de carga académica por departamento y componente.",
  },
  {
    icon: Download,
    title: "Exportación de resultados",
    description:
      "Descarga la información filtrada en formato CSV o Excel para informes internos.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Todo lo que necesitas en un solo lugar
        </h2>
        <p className="mt-4 text-muted-foreground">
          Pensado para coordinadores académicos y direcciones de departamento.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Card
            key={f.title}
            className="group border-border bg-card p-6 transition-shadow hover:shadow-card"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-base font-semibold text-foreground">
              {f.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {f.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
