import delimited "ingresos-simulados.csv", clear
gen ln_ingreso = ln(ingreso)
regress ln_ingreso educ exper, vce(robust)
