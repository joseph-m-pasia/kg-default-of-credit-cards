
from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    LIMIT_BAL: float = Field(
        ...,
        description="Amount of the given credit limit in New Taiwan Dollars (NT$).",
    )
    AGE: int = Field(
        ...,
        description="Age of the credit card holder in years.",
    )
    PAY_1: float = Field(
        ...,
        description="Repayment status in the most recent month. -1 = paid duly, 1 = payment delay for one month, 2 = payment delay for two months, and so on. See the dataset documentation for all category definitions.",
    )

    BILL_AMT1: float = Field(
        ...,
        description="Amount of bill statement in the most recent month (NT$).",
    )
    BILL_AMT2: float = Field(
        ...,
        description="Amount of bill statement one month before the most recent month (NT$).",
    )
    BILL_AMT3: float = Field(
        ...,
        description="Amount of bill statement two months before the most recent month (NT$).",
    )
    BILL_AMT4: float = Field(
        ...,
        description="Amount of bill statement three months before the most recent month (NT$).",
    )
    BILL_AMT5: float = Field(
        ...,
        description="Amount of bill statement four months before the most recent month (NT$).",
    )
    BILL_AMT6: float = Field(
        ...,
        description="Amount of bill statement five months before the most recent month (NT$).",
    )

    PAY_AMT1: float = Field(
        ...,
        description="Amount of previous payment in the most recent month (NT$).",
    )
    PAY_AMT2: float = Field(
        ...,
        description="Amount of previous payment one month before the most recent month (NT$).",
    )
    PAY_AMT3: float = Field(
        ...,
        description="Amount of previous payment two months before the most recent month (NT$).",
    )
    PAY_AMT4: float = Field(
        ...,
        description="Amount of previous payment three months before the most recent month (NT$).",
    )
    PAY_AMT5: float = Field(
        ...,
        description="Amount of previous payment four months before the most recent month (NT$).",
    )
    PAY_AMT6: float = Field(
        ...,
        description="Amount of previous payment five months before the most recent month (NT$).",
    )

    EDUCATION: int = Field(
        ...,
        description="Education level: 1 = graduate school, 2 = university, 3 = high school, 4 = others. See dataset documentation for additional codes.",
    )
    MARRIAGE: int = Field(
        ...,
        description="Marital status: 1 = married, 2 = single, 3 = others.",
    )
    SEX: int = Field(
        ...,
        description="Gender code in the original dataset: 1 = male, 2 = female.",
    )


class PredictionResponse(BaseModel):
    prediction: int = Field(
        ...,
        description="Predicted credit card default outcome: 1 = default, 0 = no default.",
    )
    probability: float = Field(
        ...,
        description="Predicted probability of credit card default, between 0 and 1.",
    )
    risk_category: str = Field(
        ...,
        description="Categorical assessment of the predicted credit risk.",
    )
