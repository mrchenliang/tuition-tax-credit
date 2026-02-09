"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calculator } from "lucide-react"

interface TaxCreditResult {
  tuitionPaid: number
  federalCredit: number
  provincialCredit: number
  totalTaxSavings: number
}

interface ProvinceInfo {
  name: string
  code: string
  provincialRate: number | null // null means eliminated
  note?: string
}

const FEDERAL_TUITION_TAX_CREDIT_RATE = 0.15 // 15% federal tax credit rate

// Provincial tuition tax credit rates (as percentage of tuition)
// Note: Some provinces have eliminated their provincial credits
const PROVINCES: ProvinceInfo[] = [
  { name: "Alberta", code: "AB", provincialRate: null, note: "Provincial credit eliminated" },
  { name: "British Columbia", code: "BC", provincialRate: 0.0506, note: "5.06% provincial credit" },
  { name: "Manitoba", code: "MB", provincialRate: 0.105, note: "10.5% provincial credit" },
  { name: "New Brunswick", code: "NB", provincialRate: 0.10, note: "10% provincial credit" },
  { name: "Newfoundland and Labrador", code: "NL", provincialRate: 0.087, note: "8.7% provincial credit" },
  { name: "Northwest Territories", code: "NT", provincialRate: 0.055, note: "5.5% provincial credit" },
  { name: "Nova Scotia", code: "NS", provincialRate: 0.0879, note: "8.79% provincial credit" },
  { name: "Nunavut", code: "NU", provincialRate: 0.04, note: "4% provincial credit" },
  { name: "Ontario", code: "ON", provincialRate: null, note: "Provincial credit eliminated" },
  { name: "Prince Edward Island", code: "PE", provincialRate: 0.098, note: "9.8% provincial credit" },
  { name: "Quebec", code: "QC", provincialRate: 0.20, note: "20% provincial credit (Quebec has its own tax system)" },
  { name: "Saskatchewan", code: "SK", provincialRate: null, note: "Provincial credit eliminated" },
  { name: "Yukon", code: "YT", provincialRate: 0.064, note: "6.4% provincial credit" },
]

export function TuitionCalculator() {
  const [tuitionPaid, setTuitionPaid] = useState<string>("")
  const [province, setProvince] = useState<string>("AB")
  const [result, setResult] = useState<TaxCreditResult | null>(null)

  function calculateTaxCredit(tuition: number, provinceCode: string): TaxCreditResult {
    // Federal tuition tax credit: 15% of eligible tuition
    const federalCredit = tuition * FEDERAL_TUITION_TAX_CREDIT_RATE
    
    // Get provincial rate
    const provinceInfo = PROVINCES.find(p => p.code === provinceCode) || PROVINCES[0]
    const provincialCredit = provinceInfo.provincialRate 
      ? tuition * provinceInfo.provincialRate 
      : 0

    const totalTaxSavings = federalCredit + provincialCredit

    return {
      tuitionPaid: tuition,
      federalCredit,
      provincialCredit,
      totalTaxSavings,
    }
  }

  function handleCalculate() {
    const tuition = parseFloat(tuitionPaid.replace(/[^0-9.]/g, ""))
    
    if (isNaN(tuition) || tuition <= 0) {
      setResult(null)
      return
    }

    // Minimum $100 requirement per institution
    if (tuition < 100) {
      setResult(null)
      return
    }

    const calculated = calculateTaxCredit(tuition, province)
    setResult(calculated)
  }

  // Auto-recalculate when province changes if there's already a valid result
  useEffect(() => {
    const tuition = parseFloat(tuitionPaid.replace(/[^0-9.]/g, ""))
    if (!isNaN(tuition) && tuition >= 100 && result) {
      const calculated = calculateTaxCredit(tuition, province)
      setResult(calculated)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [province])

  const selectedProvince = PROVINCES.find(p => p.code === province) || PROVINCES[0]

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }

  function formatNumber(value: string): string {
    // Remove all non-numeric characters except decimal point
    const cleaned = value.replace(/[^0-9.]/g, "")
    // Ensure only one decimal point
    const parts = cleaned.split(".")
    if (parts.length > 2) {
      return parts[0] + "." + parts.slice(1).join("")
    }
    return cleaned
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator className="h-6 w-6 text-primary" />
            <CardTitle>Provincial Tuition Tax Credit Calculator</CardTitle>
          </div>
          <CardDescription>
            Calculate your federal and provincial tuition tax credit savings based on your province of residence.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="province">Province or Territory</Label>
            <Select value={province} onValueChange={setProvince}>
              <SelectTrigger id="province">
                <SelectValue placeholder="Select your province" />
              </SelectTrigger>
              <SelectContent>
                {PROVINCES.map((prov) => {
                  const rateDisplay = prov.provincialRate !== null 
                    ? `${(prov.provincialRate * 100).toFixed(2)}%`
                    : "Eliminated"
                  return (
                    <SelectItem key={prov.code} value={prov.code}>
                      <div className="flex items-center justify-between w-full gap-4">
                        <span>{prov.name}</span>
                        <span className="text-muted-foreground text-xs whitespace-nowrap">
                          {rateDisplay}
                        </span>
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
            {selectedProvince.note && (
              <p className="text-xs text-muted-foreground">
                {selectedProvince.note}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="tuition">Eligible Tuition Paid (CAD)</Label>
            <Input
              id="tuition"
              type="text"
              placeholder="Enter amount (e.g., 5000)"
              value={tuitionPaid}
              onChange={(e) => {
                const formatted = formatNumber(e.target.value)
                setTuitionPaid(formatted)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleCalculate()
                }
              }}
            />
            <p className="text-xs text-muted-foreground">
              Minimum $100 per institution required to qualify
            </p>
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Calculate Tax Credit
          </button>

          {result && (
            <div className="mt-6 p-4 bg-muted rounded-lg space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Tuition Paid:</span>
                <span className="text-sm font-semibold">{formatCurrency(result.tuitionPaid)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Federal Tax Credit (15%):</span>
                <span className="text-sm font-semibold text-primary">
                  {formatCurrency(result.federalCredit)}
                </span>
              </div>
              {result.provincialCredit > 0 ? (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">
                    Provincial Tax Credit ({selectedProvince.name} - {(selectedProvince.provincialRate! * 100).toFixed(2)}%):
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    {formatCurrency(result.provincialCredit)}
                  </span>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">
                    Provincial Tax Credit ({selectedProvince.name} - Eliminated):
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">
                    {formatCurrency(0)}
                  </span>
                </div>
              )}
              <div className="pt-3 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-base font-semibold">Total Tax Savings:</span>
                  <span className="text-lg font-bold text-primary">
                    {formatCurrency(result.totalTaxSavings)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {tuitionPaid && parseFloat(tuitionPaid.replace(/[^0-9.]/g, "")) < 100 && parseFloat(tuitionPaid.replace(/[^0-9.]/g, "")) > 0 && (
            <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
              <p className="text-sm text-destructive">
                ⚠️ Minimum $100 in eligible tuition per institution is required to qualify for the tax credit.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Important Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div>
            <p className="font-semibold text-foreground mb-1">Federal Tuition Tax Credit:</p>
            <p>The federal government provides a 15% non-refundable tax credit on eligible tuition fees for all provinces and territories.</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Provincial/Territorial Credits:</p>
            <p>Most provinces and territories offer additional provincial credits on top of the federal credit. However, Alberta, Ontario, and Saskatchewan have eliminated their provincial tuition tax credits.</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Eligible Expenses:</p>
            <p>Tuition fees, mandatory lab fees, and other eligible fees as documented on your T2202 form. Parking, meal plans, and residence fees are NOT eligible.</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Non-Refundable Credit:</p>
            <p>These credits reduce your tax payable but cannot create a refund. If you don&apos;t owe tax, you can carry forward unused credits to future years or transfer up to $5,000 to a family member.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
