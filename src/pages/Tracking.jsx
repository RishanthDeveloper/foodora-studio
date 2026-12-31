import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  PackageCheck,
  Play,
  RotateCcw,
  ShieldAlert,
  Truck,
} from 'lucide-react';
import { useUserStore } from '../store/userStore';
import { formatINR } from '../utils/pricing';

const TRACKING_STAGES = [
  {
    id: 'received',
    title: 'Order Received',
    detail: 'Your demo order has been logged locally.',
    icon: Clock,
  },
  {
    id: 'confirmed',
    title: 'Kitchen Confirmed',
    detail: 'Chef has accepted the ticket and prep station is assigned.',
    icon: CheckCircle2,
  },
  {
    id: 'preparing',
    title: 'Preparing & Tempering',
    detail: 'Fresh spices tempered and dishes plated to order.',
    icon: ChefHat,
  },
  {
    id: 'sealed',
    title: 'Quality Check & Sealed',
    detail: 'Tamper-evident eco-pack sealed with accompaniments.',
    icon: PackageCheck,
  },
  {
    id: 'en-route',
    title: 'Courier En Route',
    detail: 'Demo rider is 1.4 km away from your drop pin.',
    icon: Truck,
  },
  {
    id: 'delivered',
    title: 'Delivered (Demo Complete)',
    detail: 'Enjoy your meal! Simulated tracking complete.',
    icon: MapPin,
  },
];

export default function Tracking() {
  const { orderId } = useParams();
  const orders = useUserStore((s) => s.orders);

  const activeOrder =
    (orderId ? orders.find((o) => o.id === orderId) : orders[0]) || null;

  const [stageIndex, setStageIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay || stageIndex >= TRACKING_STAGES.length - 1) return;
    const timer = setInterval(() => {
      setStageIndex((prev) => Math.min(TRACKING_STAGES.length - 1, prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, [autoPlay, stageIndex]);

  const progressPct = Math.round(((stageIndex + 1) / TRACKING_STAGES.length) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Clear Simulated Banner */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-[16px] border border-flame/40 bg-flame/12 p-4 text-sm text-ink dark:text-dark-text"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-flame-text dark:text-flame-dark" aria-hidden="true" />
        <div>
          <p className="font-bold">Simulated Order Tracker (Demo Mode)</p>
          <p className="mt-0.5 text-xs text-muted dark:text-dark-muted">
            This 6-stage timeline is a client-side simulation. No real restaurant order or courier dispatch occurs.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-flame-text dark:text-flame-dark">
            Live Simulation
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-ink dark:text-dark-text">
            {activeOrder ? `Order ${activeOrder.id}` : 'Sample Order Simulation'}
          </h1>
          <p className="mt-1 text-sm text-muted dark:text-dark-muted">
            {activeOrder
              ? `${activeOrder.restaurantName} · ${formatINR(activeOrder.summary?.total || 0)}`
              : 'Place a demo order from Checkout or preview the 6-stage tracker below.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition ${
              autoPlay
                ? 'border-sage bg-sage text-ink'
                : 'border-ink/15 dark:border-white/15 text-ink dark:text-dark-text'
            }`}
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            {autoPlay ? 'Auto-Advance: On' : 'Auto-Advance: Paused'}
          </button>

          <button
            type="button"
            onClick={() =>
              setStageIndex((prev) =>
                prev < TRACKING_STAGES.length - 1 ? prev + 1 : prev
              )
            }
            disabled={stageIndex >= TRACKING_STAGES.length - 1}
            className="min-h-[40px] rounded-full bg-flame px-4 text-xs font-semibold text-ink disabled:opacity-45"
          >
            Next Stage
          </button>

          <button
            type="button"
            onClick={() => {
              setStageIndex(0);
              setAutoPlay(true);
            }}
            aria-label="Restart tracking simulation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 dark:border-white/15 text-ink dark:text-dark-text"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 rounded-[24px] bg-surface dark:bg-dark-surface p-6 sm:p-8 border border-ink/8 dark:border-white/10 shadow-(--shadow-card)">
        <div className="flex items-center justify-between text-xs font-semibold text-muted dark:text-dark-muted">
          <span>
            Stage {stageIndex + 1} of {TRACKING_STAGES.length}
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ink/10 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-flame transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* 6-Stage Timeline */}
        <ol className="mt-8 space-y-5">
          {TRACKING_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const completed = idx < stageIndex;
            const current = idx === stageIndex;
            return (
              <li
                key={stage.id}
                className={`flex items-start gap-4 rounded-[16px] p-3.5 transition ${
                  current
                    ? 'bg-flame/12 border border-flame/40'
                    : completed
                      ? 'bg-sage/10 border border-sage/30'
                      : 'opacity-55 border border-transparent'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    current
                      ? 'bg-flame text-ink'
                      : completed
                        ? 'bg-sage text-ink'
                        : 'bg-ink/10 dark:bg-white/10 text-muted dark:text-dark-muted'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-ink dark:text-dark-text">
                    {idx + 1}. {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted dark:text-dark-muted">
                    {stage.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Order Details Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-surface dark:bg-dark-surface p-5 border border-ink/8 dark:border-white/10">
        {activeOrder ? (
          <div className="text-sm">
            <p className="font-semibold text-ink dark:text-dark-text">
              Delivering to: {activeOrder.address?.label || 'Saved Address'}
            </p>
            <p className="text-xs text-muted dark:text-dark-muted">
              {activeOrder.address?.line1}, {activeOrder.address?.city}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted dark:text-dark-muted">
            Want to test a full order? Add dishes to your cart and complete the guest checkout.
          </p>
        )}

        <div className="flex gap-3">
          <Link
            to="/profile"
            className="inline-flex min-h-[42px] items-center rounded-full border border-ink/15 dark:border-white/15 px-5 text-xs font-semibold text-ink dark:text-dark-text"
          >
            View Order History
          </Link>
          <Link
            to="/discover"
            className="inline-flex min-h-[42px] items-center rounded-full bg-ink px-5 text-xs font-semibold text-cream dark:bg-dark-text dark:text-ink"
          >
            Browse Kitchens
          </Link>
        </div>
      </div>
    </div>
  );
}
