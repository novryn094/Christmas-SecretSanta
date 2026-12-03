import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type PagePlaceholderProps = {
  title: string;
  description: string;
  steps?: readonly string[];
};

/** Temporary page body until a feature is built. Lists the flow it will follow. */
export function PagePlaceholder({ title, description, steps }: PagePlaceholderProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>

      {steps && steps.length > 0 ? (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Coming soon</CardTitle>
            <CardDescription>The elves are still building this page. It will work like this:</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
