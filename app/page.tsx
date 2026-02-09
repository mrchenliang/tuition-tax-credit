import { TuitionCalculator } from "@/components/tuition-calculator"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Provincial Tuition Tax Credit Calculator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Calculate your federal and provincial tax savings from eligible tuition payments
          </p>
        </div>
        <TuitionCalculator />
      </div>
    </main>
  )
}
