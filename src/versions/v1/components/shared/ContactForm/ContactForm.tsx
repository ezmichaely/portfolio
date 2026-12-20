import { Button } from "@/versions/v1/components/ui/button";

/** v1 has no backend: the "form" is a mailto call to action. */
export default function ContactForm() {
  return (
    <div className="flex w-full flex-col items-start justify-start gap-y-6 rounded-xl border-4 border-blues-light bg-accent p-5 lg:w-1/2">
      <Button variant="submit" href="mailto:ezmichaely@gmail.com">
        <h1>Send me a message</h1>
      </Button>
    </div>
  );
}
