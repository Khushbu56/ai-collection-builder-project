import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

interface CollectionLayout {
  id: string
  title: string
  description: string
  image: string
  category: string
}

const COLLECTION_LAYOUTS: CollectionLayout[] = [
  {
    id: 'wedding-gift',
    title: 'Wedding Gift',
    description: 'Collect gifts for a wedding celebration',
    image: '🎂',
    category: 'Wedding',
  },
  {
    id: 'baby-shower',
    title: 'Secret! Baby Shower + Gift',
    description: 'Baby shower collection with gift registry',
    image: '👶',
    category: 'Baby',
  },
  {
    id: 'team-gift',
    title: 'Volleyball Coach Gift',
    description: 'Team gift collection for coach appreciation',
    image: '🏐',
    category: 'Sports',
  },
  {
    id: 'coworker-retirement',
    title: 'Coworker Retirement Lunch + Gift',
    description: 'Retirement celebration collection',
    image: '🎉',
    category: 'Retirement',
  },
  {
    id: 'birthday-gift',
    title: 'Birthday Gift',
    description: 'Collect money for a birthday celebration',
    image: '🎂',
    category: 'Birthday',
  },
  {
    id: 'graduation-gift',
    title: 'Graduation Gift',
    description: 'Congratulate with a graduation gift',
    image: '🎓',
    category: 'Graduation',
  },
  {
    id: 'housewarming',
    title: 'Housewarming Gift',
    description: 'Welcome someone to their new home',
    image: '🏠',
    category: 'Home',
  },
  {
    id: 'anniversary',
    title: 'Anniversary Gift',
    description: 'Celebrate an anniversary milestone',
    image: '💕',
    category: 'Celebration',
  },
]

interface GroupGiftsGalleryProps {
  onBack: () => void
}

export default function GroupGiftsGallery({ onBack }: GroupGiftsGalleryProps) {
  const navigate = useNavigate()

  const handleSelectLayout = (layoutId: string) => {
    navigate(`/wizard?step=input&type=${layoutId}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 py-12"
    >
      {/* Header */}
      <div className="space-y-4">
        <button
          onClick={onBack}
          className="text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
        >
          ← Back to Dashboard
        </button>
        <h1 className="text-h1 font-heading font-bold text-gray-900">
          Collection: Group Gifts
        </h1>
        <p className="text-lg text-gray-600">
          Collecting money for group gift is now easier than ever. Jump start your collection from the options below:
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLLECTION_LAYOUTS.map((layout, index) => (
          <motion.button
            key={layout.id}
            onClick={() => handleSelectLayout(layout.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group text-left card overflow-hidden hover:shadow-lg transition-all cursor-pointer duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {/* Image Container */}
            <div className="h-40 bg-gradient-to-br from-orange-100 to-yellow-100 flex items-center justify-center text-6xl overflow-hidden">
              <span className="group-hover:scale-110 transition-transform duration-200">
                {layout.image}
              </span>
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
              <h3 className="font-heading font-bold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                {layout.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-2">
                {layout.description}
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded">
                  {layout.category}
                </span>
                <span className="text-orange-500 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Custom Option */}
      {/* <div className="mt-12 pt-8 border-t">
        <h2 className="text-lg font-heading font-bold text-gray-900 mb-4">
          Or create a custom collection
        </h2>
        <motion.button
          onClick={() => navigate('/wizard?step=input&type=custom')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary"
        >
          Start with AI Creator
        </motion.button>
      </div> */}
    </motion.div>
  )
}
