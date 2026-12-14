library(sandwich)
library(lmtest)

datos <- read.csv("ingresos-simulados.csv")
modelo <- lm(log(ingreso) ~ educ + exper, data = datos)

coeftest(modelo, vcov = vcovHC(modelo, type = "HC1"))
summary(modelo)$r.squared
