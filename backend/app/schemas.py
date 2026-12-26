from pydantic import BaseModel, Field, model_validator
from typing import Literal


class CustomerData(BaseModel):

    # Numerical features
    SeniorCitizen: int = Field(ge=0, le=1)
    tenure: int = Field(ge=0, le=72)
    MonthlyCharges: float = Field(ge=0)
    TotalCharges: float = Field(ge=0)

    # Customer information
    gender: Literal["Female", "Male"]
    Partner: Literal["Yes", "No"]
    Dependents: Literal["Yes", "No"]

    # Services
    PhoneService: Literal["Yes", "No"]
    MultipleLines: Literal["Yes", "No", "No phone service"]

    InternetService: Literal["DSL", "Fiber optic", "No"]
    OnlineSecurity: Literal["Yes", "No", "No internet service"]
    OnlineBackup: Literal["Yes", "No", "No internet service"]
    DeviceProtection: Literal["Yes", "No", "No internet service"]
    TechSupport: Literal["Yes", "No", "No internet service"]
    StreamingTV: Literal["Yes", "No", "No internet service"]
    StreamingMovies: Literal["Yes", "No", "No internet service"]

    # Billing information
    Contract: Literal["Month-to-month", "One year", "Two year"]
    PaperlessBilling: Literal["Yes", "No"]

    PaymentMethod: Literal[
        "Electronic check",
        "Mailed check",
        "Bank transfer (automatic)",
        "Credit card (automatic)"
    ]

    @model_validator(mode="after")
    def validate_services(self):

        # Phone service validation
        if self.PhoneService == "No":
            if self.MultipleLines != "No phone service":
                raise ValueError(
                    "MultipleLines must be 'No phone service' "
                    "when PhoneService is 'No'."
                )

        # Internet service validation
        internet_services = [
            self.OnlineSecurity,
            self.OnlineBackup,
            self.DeviceProtection,
            self.TechSupport,
            self.StreamingTV,
            self.StreamingMovies
        ]

        if self.InternetService == "No":
            if any(value != "No internet service" for value in internet_services):
                raise ValueError(
                    "Internet-related services must be "
                    "'No internet service' when InternetService is 'No'."
                )

        else:
            if any(value == "No internet service" for value in internet_services):
                raise ValueError(
                    "'No internet service' is invalid when "
                    "InternetService is DSL or Fiber optic."
                )

        return self