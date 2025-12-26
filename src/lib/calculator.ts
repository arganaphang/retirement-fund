interface SavingsScheduleItem {
  year: number;
  monthlySaving: number;
  yearlySaving: number;
  balanceEndYear: number;
}

interface RetirementPlanResult {
  targetFund: number;
  optimalBaseMonthly: number;
  schedules: SavingsScheduleItem[];
  finalBalance: number;
  futureMonthlyExpense: number;
  futureAnnualExpense: number;
  yearsToRetire: number;
  totalContributions: number;
}

interface CalculateOptimalBaseMonthlyParams {
  targetFund: number;
  annualReturn: number;
  years: number;
  growthRate?: number;
}

function calculateOptimalBaseMonthly({
  targetFund,
  annualReturn,
  years,
  growthRate = 0.05
}: CalculateOptimalBaseMonthlyParams): number {
  if (years <= 0 || targetFund <= 0) return 0;
  if (annualReturn <= -1) return targetFund / (years * 12); // safety
  
  let low = 0;
  let high = targetFund / 12;
  
  for (let iter = 0; iter < 50; iter++) {
    const mid = (low + high) / 2;
    const simulatedFV = simulateTotal(mid, annualReturn, years, growthRate);
    if (simulatedFV < targetFund) low = mid;
    else high = mid;
  }
  return low;
}

function simulateTotal(
  baseMonthly: number,
  annualReturn: number,
  years: number,
  growthRate: number
): number {
  let balance = 0;
  const monthlyReturn = annualReturn / 12;
  for (let year = 1; year <= years; year++) {
    const monthlySaving = baseMonthly * Math.pow(1 + growthRate, year - 1);
    for (let month = 1; month <= 12; month++) {
      balance = (balance + monthlySaving) * (1 + monthlyReturn);
    }
  }
  return balance;
}

interface GenerateSavingsScheduleWithInitialParams {
  annualReturn: number;
  years: number;
  baseMonthly: number;
  growthRate: number;
  initialBalance?: number;
}

function generateSavingsScheduleWithInitial({
  annualReturn,
  years,
  baseMonthly,
  growthRate,
  initialBalance = 0
}: GenerateSavingsScheduleWithInitialParams): SavingsScheduleItem[] {
  if (years <= 0) return [];
  
  const schedule: SavingsScheduleItem[] = [];
  let currentBalance = initialBalance || 0;
  const monthlyReturn = annualReturn / 12;

  for (let year = 1; year <= years; year++) {
    const monthlySaving = baseMonthly * Math.pow(1 + growthRate, year - 1);
    let yearlySaving = 0;

    for (let month = 1; month <= 12; month++) {
      currentBalance = (currentBalance + monthlySaving) * (1 + monthlyReturn);
      yearlySaving += monthlySaving;
    }

    schedule.push({
      year,
      monthlySaving: Math.round(monthlySaving),
      yearlySaving: Math.round(yearlySaving),
      balanceEndYear: Math.round(currentBalance)
    });
  }
  return schedule;
}

interface CalculateFullRetirementPlanParams {
  current_age: number; retire_age: number; inflation_rate: number;
  return_rate: number; growth_rate: number; monthly_expense: number;
  current_balance?: number; withdrawal_rate?: number;
}

export function calculateFullRetirementPlan({
  current_age, retire_age, inflation_rate, return_rate, growth_rate,
  monthly_expense, current_balance = 0, withdrawal_rate = 0.04
}: CalculateFullRetirementPlanParams): RetirementPlanResult {
  
  const yearsToRetire = Math.max(0, retire_age - current_age);
  
  // SAFETY CHECKS
  if (yearsToRetire === 0) {
    return {
      targetFund: 0, optimalBaseMonthly: 0, schedules: [],
      finalBalance: current_balance || 0, futureMonthlyExpense: monthly_expense,
      futureAnnualExpense: monthly_expense * 12, yearsToRetire: 0, totalContributions: 0
    };
  }
  
  const futureMonthlyExpense = monthly_expense * Math.pow(1 + inflation_rate, yearsToRetire);
  const futureAnnualExpense = futureMonthlyExpense * 12;
  const targetFund = futureAnnualExpense / Math.max(0.001, withdrawal_rate);
  const adjustedTarget = Math.max(0, targetFund - (current_balance || 0));
  
  const optimalBaseMonthly = calculateOptimalBaseMonthly({
    targetFund: adjustedTarget, annualReturn: return_rate,
    years: yearsToRetire, growthRate: growth_rate
  });
  
  const schedule = generateSavingsScheduleWithInitial({
    annualReturn: return_rate,
    years: yearsToRetire, 
    baseMonthly: optimalBaseMonthly,
    growthRate: growth_rate, 
    initialBalance: current_balance || 0
  });
  
  // SAFETY: Pastikan schedule ada & tidak kosong
  const finalBalance = schedule.length > 0 
    ? schedule[schedule.length - 1].balanceEndYear 
    : (current_balance || 0);
  
  const totalContributions = schedule.reduce((sum, item) => sum + item.yearlySaving, 0);
  
  return {
    targetFund: Math.round(targetFund),
    optimalBaseMonthly: Math.round(optimalBaseMonthly),
    schedules: schedule,
    finalBalance: Math.round(finalBalance),
    futureMonthlyExpense: Math.round(futureMonthlyExpense),
    futureAnnualExpense: Math.round(futureAnnualExpense),
    yearsToRetire,
    totalContributions: Math.round(totalContributions)
  };
}
