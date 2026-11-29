export const predictionFields = [
  // Credit information
  {
    name: "LIMIT_BAL",
    label: "Credit Limit",
    description: "Amount of the assigned credit limit for the credit card.",
    unit: "NT$",
  },

  // Personal information
  {
    name: "AGE",
    label: "Age",
    description: "Age of the credit card holder.",
    unit: "Years",
  },
  {
    name: "SEX",
    label: "Gender",
    description: "Gender code: 1 = Male, 2 = Female.",
    type: "select",
    options: [
      { label: "Male", value: 1 },
      { label: "Female", value: 2 },
    ],
  },
  {
    name: "EDUCATION",
    label: "Education Level",
    description: "Education level: 1 = Graduate School, 2 = University, 3 = High School, 4 = Others.",
    type: "select",
    options: [
      { label: "Graduate School", value: 1 },
      { label: "University", value: 2 },
      { label: "High School", value: 3 },
      { label: "Others", value: 4 },
    ],
  },
  {
    name: "MARRIAGE",
    label: "Marital Status",
    description: "Marital status: 1 = Married, 2 = Single, 3 = Others.",
    type: "select",
    options: [
      { label: "Married", value: 1 },
      { label: "Single", value: 2 },
      { label: "Others", value: 3 },
    ],
  },

  // Repayment status
  {
    name: "PAY_1",
    label: "Repayment Status – Most Recent Month",
    description: "Repayment status: -2 = No consumption, -1 = Paid duly, 0 = Use of revolving credit, 1 = Payment delay for one month, 2 = Payment delay for two months, and so on.",
    type: "number",
  },

  // Billing history
  {
    name: "BILL_AMT1",
    label: "Bill Amount – Most Recent Month",
    description: "Amount of the most recent bill statement.",
    unit: "NT$",
  },
  {
    name: "BILL_AMT2",
    label: "Bill Amount – 1 Month Ago",
    description: "Amount of the bill statement from one month before the most recent month.",
    unit: "NT$",
  },
  {
    name: "BILL_AMT3",
    label: "Bill Amount – 2 Months Ago",
    description: "Amount of the bill statement from two months before the most recent month.",
    unit: "NT$",
  },
  {
    name: "BILL_AMT4",
    label: "Bill Amount – 3 Months Ago",
    description: "Amount of the bill statement from three months before the most recent month.",
    unit: "NT$",
  },
  {
    name: "BILL_AMT5",
    label: "Bill Amount – 4 Months Ago",
    description: "Amount of the bill statement from four months before the most recent month.",
    unit: "NT$",
  },
  {
    name: "BILL_AMT6",
    label: "Bill Amount – 5 Months Ago",
    description: "Amount of the bill statement from five months before the most recent month.",
    unit: "NT$",
  },

  // Payment history
  {
    name: "PAY_AMT1",
    label: "Payment Amount – Most Recent Month",
    description: "Amount of the most recent previous payment.",
    unit: "NT$",
  },
  {
    name: "PAY_AMT2",
    label: "Payment Amount – 1 Month Ago",
    description: "Amount of the previous payment made one month before the most recent month.",
    unit: "NT$",
  },
  {
    name: "PAY_AMT3",
    label: "Payment Amount – 2 Months Ago",
    description: "Amount of the previous payment made two months before the most recent month.",
    unit: "NT$",
  },
  {
    name: "PAY_AMT4",
    label: "Payment Amount – 3 Months Ago",
    description: "Amount of the previous payment made three months before the most recent month.",
    unit: "NT$",
  },
  {
    name: "PAY_AMT5",
    label: "Payment Amount – 4 Months Ago",
    description: "Amount of the previous payment made four months before the most recent month.",
    unit: "NT$",
  },
  {
    name: "PAY_AMT6",
    label: "Payment Amount – 5 Months Ago",
    description: "Amount of the previous payment made five months before the most recent month.",
    unit: "NT$",
  },
];
