import { useState } from 'react'
import { motion } from 'framer-motion'

interface WizardTemplateProps {
  onBack: () => void
}

export default function WizardTemplate({ onBack }: WizardTemplateProps) {
  const [donationAmount, setDonationAmount] = useState('')
  const [customAmount, setCustomAmount] = useState('')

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
      </div>

      <div className="card p-8 space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="w-full aspect-video bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center text-7xl">
            💍
          </div>
          <div className="space-y-2">
            <h1 className="text-h2 font-heading font-bold text-gray-900">
              Wedding Gift Donation Help
            </h1>
            <p className="text-gray-600">
              Hey everyone! I'd appreciate your help in giving the couple a special gift for
              their big day! Any contribution you can make would be wonderful.
            </p>
          </div>
        </div>

        {/* Donation Options */}
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-gray-700">
            Select donation amount
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[25, 50, 100, 200].map((amount) => (
              <motion.button
                key={amount}
                onClick={() => {
                  setDonationAmount(String(amount))
                  setCustomAmount('')
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`py-3 rounded-lg font-semibold transition-all ${
                  donationAmount === String(amount)
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                ${amount}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div className="space-y-2">
          <label htmlFor="custom-amount" className="block text-sm font-semibold text-gray-700">
            Custom amount
          </label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-3 text-gray-600">$</span>
              <input
                id="custom-amount"
                type="number"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value)
                  if (e.target.value) setDonationAmount('')
                }}
                placeholder="Enter amount"
                className="input-field pl-8"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 btn-secondary"
          >
            Save
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 btn-primary"
          >
            Withdraw
          </motion.button>
        </div>

        {/* Additional Options */}
        <div className="border-t pt-6">
          <button className="w-full py-3 text-teal-600 font-semibold hover:text-teal-700 transition-colors flex items-center justify-center gap-2">
            <span>➕</span>
            Add custom donation
          </button>
        </div>
      </div>
    </motion.div>
  )
}
