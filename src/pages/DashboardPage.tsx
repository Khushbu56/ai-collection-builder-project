export default function DashboardPage() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-h1 font-heading font-bold text-gray-900">
            What would you like to build today?
          </h1>
        </div>

        {/* Collections Section */}
        <div className="space-y-6">
          <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            Collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Online Shop */}
            <CollectionCard
              icon="🛍️"
              title="Online Shop"
              description="Sell items online to optimize sales"
              href="/wizard?type=online-shop"
            />
            {/* Group Gifts */}
            <CollectionCard
              icon="🎁"
              title="Group Gifts"
              description="Easily collect money for group gifts"
              href="/wizard?step=gallery&type=group-gifts"
            />
            {/* Forms */}
            <CollectionCard
              icon="📋"
              title="Forms"
              description="Sign ups, forms, and waivers without payments"
              href="/wizard?type=forms"
            />
            {/* Recurring Payments */}
            <CollectionCard
              icon="💳"
              title="Recurring Payments"
              description="Membership registration or subscription dues"
              href="/wizard?type=recurring"
            />
            {/* Event Tickets */}
            <CollectionCard
              icon="🎟️"
              title="Event Tickets"
              description="Sell tickets and accept payments"
              href="/wizard?type=event-tickets"
              badge="Pro plan"
            />
            {/* Custom All-in-One */}
            <CollectionCard
              icon="⚙️"
              title="Custom All-in-One"
              description="Sell or collect anything (items, tickets, forms, etc.)"
              href="/wizard?type=custom"
              badge="Pro plan"
            />
          </div>
        </div>

        {/* Fundraiser Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Fundraiser
            </h2>
            <a href="#" className="text-blue-700 text-sm hover:underline">
              Learn more
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Flat Donations */}
            <CollectionCard
              icon="💰"
              title="Flat Donations"
              description="Supporters to contribute a one-time donation"
              href="/wizard?type=flat-donations"
            />
            {/* Product Sales */}
            <CollectionCard
              icon="🛒"
              title="Product Sales"
              description="Supporters purchase from an online sales catalog"
              href="/wizard?type=product-sales"
            />
            {/* Activity-based Athon */}
            <CollectionCard
              icon="🚀"
              title="Activity-based Athon"
              description="Supporters pledge amount per participant activity"
              href="/wizard?type=athon"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface CollectionCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  badge?: string;
}

function CollectionCard({
  icon,
  title,
  description,
  href,
  badge,
}: CollectionCardProps) {
  const isGroupGifts = title === "Group Gifts"; // only active card
  return (
    <div
      onClick={isGroupGifts ? () => (window.location.href = href) : undefined}
      className={`
        group card p-6 transition-all duration-200
        ${
          isGroupGifts
            ? "cursor-pointer hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            : "cursor-not-allowed opacity-50"
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3 flex-1">
          <div className="text-4xl">{icon}</div>

          <h3
            className={`
              text-lg font-heading font-bold text-gray-900
              ${
                isGroupGifts
                  ? "group-hover:text-orange-500 transition-colors"
                  : ""
              }
            `}
          >
            {title}
          </h3>

          <p className="text-sm text-gray-600">{description}</p>
        </div>

        {badge && (
          <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs font-semibold rounded-full whitespace-nowrap">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
