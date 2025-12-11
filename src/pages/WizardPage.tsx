import { useSearchParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import WizardInput from "../components/wizard/WizardInput";
import WizardPreview from "../components/wizard/WizardPreview";
import WizardTemplate from "../components/wizard/WizardTemplate";
import GroupGiftsGallery from "../components/GroupGiftsGallery";
import LoadingSpinner from "../components/LoadingSpinner";
import * as Yup from "yup";

type WizardStep = "input" | "preview" | "template" | "gallery";

const SUGGESTION_CHIPS = [
  "Christmas",
  "Baby Shower",
  "Retirement",
  "Staff Giving",
];

const validationSchema = Yup.object({
  prompt: Yup.string()
    .min(5, "Please provide more details")
    .required("Required"),
});

export default function WizardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const step = (searchParams.get("step") || "input") as WizardStep;
  const initialPrompt = searchParams.get("prompt") || "";
  const collectionType = searchParams.get("type") || "";

  const {
    data: templates,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["ai-templates", initialPrompt],
    queryFn: async () => {
      if (!initialPrompt) return null;

      const response = await fetch(
        "http://localhost:3001/api/ai/generate-collection",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userPrompt: initialPrompt }),
        }
      );

      if (!response.ok) throw new Error("Failed to generate templates");
      return response.json();
    },
    enabled: false, // only fetch after clicking submit or chip
  });

  const handleSubmit = async (values: { prompt: string }) => {
    searchParams.set("prompt", values.prompt);
    searchParams.set("step", "preview");
    setSearchParams(searchParams);
    await refetch();
  };

  const handleSuggestionClick = (suggestion: string) => {
    searchParams.set("prompt", suggestion);
    searchParams.set("step", "preview");
    setSearchParams(searchParams);

    setTimeout(() => {
      refetch().then(() => {
        window.scrollTo({ top: 200, behavior: "smooth" });
      });
    }, 120);
  };

  const handleBackFromGallery = () => navigate("/");

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50">
      <div className="w-full px-4 sm:px-6 lg:px-12 py-4">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={() => {
              if (step === "gallery") handleBackFromGallery();
              else navigate("/");
            }}
            className="text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
          >
            ← Previous
          </button>
        </div>

        <AnimatePresence mode="wait">
          {/* Gallery */}
          {step === "gallery" && (
            <GroupGiftsGallery key="gallery" onBack={handleBackFromGallery} />
          )}

          {/* Input Step */}
          {step === "input" && (
            <WizardInput
              key="input"
              initialPrompt={initialPrompt}
              onSubmit={handleSubmit}
              onSuggestionClick={handleSuggestionClick}
              suggestions={SUGGESTION_CHIPS}
              validationSchema={validationSchema}
            />
          )}

          {/* Preview Step */}
          {step === "preview" && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Always show compact input bar */}
              <WizardInput
                initialPrompt={initialPrompt}
                onSubmit={handleSubmit}
                onSuggestionClick={handleSuggestionClick}
                suggestions={[]} // hide chips in preview
                validationSchema={validationSchema}
                compact
              />

              {/* Loading Spinner */}
              {isLoading && (
                <div className="flex justify-center py-20">
                  <LoadingSpinner />
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="text-center py-12">
                  <p className="text-red-600 mb-4">
                    Something went wrong. Please try again.
                  </p>
                  <button onClick={() => refetch()} className="btn-primary">
                    Retry
                  </button>
                </div>
              )}

              {/* Render AI Preview */}
              {templates && (
                <WizardPreview
                  templates={
                    templates.templates || templates.data || [templates]
                  }
                  feedback={templates.feedback || ""}
                  onSelectTemplate={() => {
                    searchParams.set("step", "template");
                    setSearchParams(searchParams);
                  }}
                  onBack={function (): void {
                    throw new Error("Function not implemented.");
                  }}
                />
              )}

              {/* {templates && (
                <WizardPreview
                  templates={templates.templates}
                  feedback={templates.feedback}
                  onSelectTemplate={() => {
                    searchParams.set("step", "template");
                    setSearchParams(searchParams);
                  }}
                />
              )} */}
            </motion.div>
          )}

          {/* Template Step */}
          {step === "template" && (
            <motion.div
              key="template"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <WizardTemplate
                onBack={() => {
                  const step = searchParams.get("step");
  const type = searchParams.get("type");

  // CASE 1 → User selected from GROUP GIFTS gallery
  if (type === "group-gifts") {

    // If in PREVIEW → return to input (with value)
    if (step === "preview") {
      searchParams.set("step", "input");
      setSearchParams(searchParams);
      return;
    }

    // If in INPUT → return to gallery
    if (step === "input") {
      searchParams.set("step", "gallery");
      setSearchParams(searchParams);
      return;
    }

    // If already in gallery → go Dashboard
    if (step === "gallery") {
      navigate("/");
      return;
    }
  }

  // CASE 2 → Everything else goes back to Dashboard
  navigate("/");
                  searchParams.set("step", "preview");
                  setSearchParams(searchParams);
                  
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
