import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

datos = pd.read_csv("ingresos-simulados.csv")
modelo = smf.ols("np.log(ingreso) ~ educ + exper", data=datos).fit(cov_type="HC1")

print(modelo.summary())
