import { Formik, Form } from "formik";
import { ObjectSchema } from "yup";
import { motion } from "framer-motion";

interface WizardInputProps {
  initialPrompt?: string;
  onSubmit: (values: { prompt: string }) => Promise<void>;
  onSuggestionClick: (suggestion: string) => void;
  suggestions: string[];
  validationSchema: ObjectSchema<any>;
  compact?: boolean; // <--- NEW
}

export default function WizardInput({
  initialPrompt = "",
  onSubmit,
  onSuggestionClick,
  suggestions,
  validationSchema,
  compact = false
}: WizardInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: compact ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`space-y-6 ${compact ? "pt-0 pb-2" : "py-12"}`}
    >
      {!compact && (
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold text-neutral-900">
            Hi Khushbu, I’ll help you get started!
          </h1>
          <p className="text-lg text-neutral-600">
            Tell us about the group gift you're collecting for:
          </p>
        </div>
      )}

      <Formik
        enableReinitialize
        initialValues={{ prompt: initialPrompt }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ values, errors, touched, handleChange, setFieldValue }) => (
          <Form className="space-y-4 w-full max-w-2xl mx-auto">

            {/* INPUT BAR */}
            <div className="relative">
              <input
                type="text"
                name="prompt"
                value={values.prompt}
                onChange={handleChange}
                placeholder="I need a page that will help me collect donations..."
                className="w-full px-5 py-4 border border-neutral-300 rounded-xl
                  focus:ring-2 focus:ring-orange-500 text-lg bg-white"
              />
              {errors.prompt && touched.prompt && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.prompt}
                </p>
              )}
            </div>

            {/* SUGGESTION CHIPS */}
            {!compact && (
              <div className="flex flex-wrap gap-3 justify-center mt-2">
                {suggestions.map((suggestion) => (
                  <motion.button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setFieldValue("prompt", suggestion);
                      onSuggestionClick(suggestion);
                    }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-4 py-2 rounded-full bg-teal-100 text-teal-700 
                      hover:bg-teal-200 transition text-sm font-medium shadow-sm"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            )}

            {/* NO GET STARTED BUTTON IN COMPACT MODE */}
            {!compact && (
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-orange-500 text-white py-3 rounded-xl text-lg font-semibold
                  hover:bg-orange-600 transition"
              >
                Get Started
              </motion.button>
            )}

          </Form>
        )}
      </Formik>
    </motion.div>
  );
}
