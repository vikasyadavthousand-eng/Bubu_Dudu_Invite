import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { useCallback, useState } from "react";
import { Ambience } from "@/components/cute/Ambience";
import { CornerStickers } from "@/components/cute/CornerStickers";
import { MuteButton } from "@/components/cute/MuteButton";
import { HelloScreen } from "@/components/screens/HelloScreen";
import { InvitationScreen } from "@/components/screens/InvitationScreen";
import { CelebrationScreen } from "@/components/screens/CelebrationScreen";
import { DayScreen } from "@/components/screens/DayScreen";
import { FoodScreen } from "@/components/screens/FoodScreen";
import { DessertScreen } from "@/components/screens/DessertScreen";
import { ChecklistScreen } from "@/components/screens/ChecklistScreen";
import { TicketScreen } from "@/components/screens/TicketScreen";
import { SecretScene } from "@/components/screens/SecretScene";

const TITLE = "Lunch Date at Majnu Ka Tila 🌸 with Bubu & Dudu";
const DESCRIPTION =
  "A cute interactive invitation where Bubu & Dudu help ask you out for a lunch date at Majnu Ka Tila — momos, dessert and a memory to keep.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Step =
  | "hello"
  | "ask"
  | "celebrate"
  | "day"
  | "food"
  | "dessert"
  | "checklist"
  | "ticket"
  | "secret";

function Index() {
  const [step, setStep] = useState<Step>("hello");
  const [day, setDay] = useState("Saturday");
  const [foods, setFoods] = useState<string[]>([]);
  const [dessert, setDessert] = useState("Surprise Me");

  const goSecret = useCallback(() => {
    setTimeout(() => setStep("secret"), 3000);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <Ambience />
      <CornerStickers />
      <MuteButton />

      <AnimatePresence mode="wait">
        {step === "hello" && <HelloScreen key="hello" onNext={() => setStep("ask")} />}
        {step === "ask" && <InvitationScreen key="ask" onYes={() => setStep("celebrate")} />}
        {step === "celebrate" && <CelebrationScreen key="celebrate" onDone={() => setStep("day")} />}
        {step === "day" && (
          <DayScreen
            key="day"
            onPick={(d) => {
              setDay(d);
              setStep("food");
            }}
          />
        )}
        {step === "food" && (
          <FoodScreen
            key="food"
            onNext={(f) => {
              setFoods(f);
              setStep("dessert");
            }}
          />
        )}
        {step === "dessert" && (
          <DessertScreen
            key="dessert"
            onPick={(d) => {
              setDessert(d);
              setStep("checklist");
            }}
          />
        )}
        {step === "checklist" && <ChecklistScreen key="checklist" onDone={() => setStep("ticket")} />}
        {step === "ticket" && (
          <TicketScreen key="ticket" day={day} foods={foods} dessert={dessert} onFinish={goSecret} />
        )}
        {step === "secret" && <SecretScene key="secret" />}
      </AnimatePresence>
    </main>
  );
}
