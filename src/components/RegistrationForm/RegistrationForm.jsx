import { useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./RegistrationForm.module.css";

const schema = yup.object().shape({
	email: yup
		.string()
		.email("Введите корректный email")
		.required("Email обязателен"),
	password: yup
		.string()
		.min(6, "Пароль должен быть не менее 6 символов")
		.required("Пароль обязателен"),
	confirmPassword: yup
		.string()
		.oneOf([yup.ref("password"), null], "Пароли не совпадают")
		.required("Подтверждение пароля обязательно"),
});

export default function RegistrationForm() {
	const registerButtonRef = useRef(null);

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors, isValid },
	} = useForm({
		resolver: yupResolver(schema),
		mode: "onChange",
	});

	const onSubmit = (data) => {
		console.log(data);
	};

	const emailValid = watch("email");
	const passValid = watch("password");
	const confirmValid = watch("confirmPassword");

	if (emailValid && passValid && confirmValid && isValid) {
		registerButtonRef.current?.focus();
	}

	return (
		<div className={styles.container}>
			<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
				<h1 className={styles.title}>Регистрация</h1>

				<div className={styles.field}>
					<label className={styles.label}>Email</label>
					<input
						type="email"
						{...register("email")}
						className={`${styles.input} ${errors.email ? styles.errorInput : ""}`}
						placeholder="abc@mail.ru"
					/>
					{errors.email && (
						<p className={styles.errorText}>
							{errors.email.message}
						</p>
					)}
				</div>

				<div className={styles.field}>
					<label className={styles.label}>Пароль</label>
					<input
						type="password"
						{...register("password")}
						className={`${styles.input} ${
							errors.password ? styles.errorInput : ""
						}`}
						placeholder="Введите пароль"
					/>
					{errors.password && (
						<p className={styles.errorText}>
							{errors.password.message}
						</p>
					)}
				</div>

				<div className={styles.field}>
					<label className={styles.label}>Повторите пароль</label>
					<input
						type="password"
						{...register("confirmPassword")}
						className={`${styles.input} ${
							errors.confirmPassword ? styles.errorInput : ""
						}`}
						placeholder="Повторите пароль"
					/>
					{errors.confirmPassword && (
						<p className={styles.errorText}>
							{errors.confirmPassword.message}
						</p>
					)}
				</div>

				<button
					ref={registerButtonRef}
					type="submit"
					disabled={!isValid}
					className={`${styles.button} ${
						!isValid ? styles.buttonDisabled : ""
					}`}
				>
					Зарегистрироваться
				</button>
			</form>
		</div>
	);
}
