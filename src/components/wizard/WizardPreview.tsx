import { motion } from 'framer-motion'

export interface Template {
  id: string
  title: string
  description: string
  image: string
  category: string
  suggestedAmounts?: number[]
}

interface WizardPreviewProps {
  templates: Template[]
  feedback: string
  onSelectTemplate: () => void
  onBack: () => void
}

export default function WizardPreview({
  templates,
  feedback,
  onSelectTemplate,
  onBack,
}: WizardPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 py-12"
    >
      <div className="space-y-4">
        <button
          onClick={onBack}
          className="text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
        >
          ← Previous
        </button>
        <p className="text-lg text-gray-600">{feedback}</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-h2 font-heading font-bold text-gray-900">
          Ready to use templates
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={onSelectTemplate}
              className="group card overflow-hidden cursor-pointer hover:shadow-lg transition-all"
            >
              <div className="aspect-video bg-gradient-to-br from-orange-100 to-orange-200 overflow-hidden relative">
                {template.image ? (
                  <img
                    src={template.image}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">
                    {getIconForTemplate(template.category)}
                  </div>
                )}
              </div>
              <div className="p-6 space-y-3">
                <div className="space-y-1">
                  <h3 className="text-lg font-heading font-bold text-gray-900">
                    {template.title}
                  </h3>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </div>
                {template.suggestedAmounts && (
                  <div className="flex gap-2 flex-wrap pt-2">
                    {template.suggestedAmounts.map((amount) => (
                      <span
                        key={amount}
                        className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded"
                      >
                        ${amount}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.button
        onClick={onSelectTemplate}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full btn-primary"
      >
        Try this out
      </motion.button>
    </motion.div>
  )
}

function getIconForTemplate(category: string): string {
  const iconMap: Record<string, string> = {
    wedding: '💍',
    'baby-shower': '👶',
    retirement: '🎉',
    'staff-giving': '🎁',
    default: '🎁',
  }
  return iconMap[category.toLowerCase()] || iconMap.default
}
