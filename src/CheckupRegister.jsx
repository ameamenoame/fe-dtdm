import { useState } from "react";
import { registerCheckupList } from "./urls";
import { alert_user, is_response_ok } from "./utils";
import { useNavigate } from "react-router";

const CheckupSignup = () => {
	const [checkupDate, setDate] = useState('');
	const [reason, setReason] = useState('');

	const navigate = useNavigate();

	const createSignup = async () => {
		const res = await registerCheckupList(checkupDate, reason);
		if (is_response_ok(res)) {
			alert_user("Đặt hẹn thành công.");
			navigate("/");
		} else {
			alert_user("Đặt hẹn thất bại.");
		}
	};

	return (
		<form class="input-group flex-column mt-4 w-50" onSubmit={(e) => {
			e.preventDefault();
			createSignup();
		}}>
			<h1 class="fw-bold lead">Đặt hẹn khám</h1>
			<div>
				<label for="checkup-date-input" class="form-label">Ngày khám</label>
				<input required type="date" value={checkupDate}
					onChange={({ target }) => setDate(target.value)}
					min={new Date().toISOString().split("T")[0]}
					class="form-control" id="checkup-date-input" />
			</div>

			<div>
				<label for="reason-input" class="form-label">Lý do khám</label>
				<textarea required type="text" value={reason}
					onChange={({ target }) => setReason(target.value)}
					class="form-control" id="reason-input" />
			</div>
			

			<p class="text-muted mt-3">Khi có danh sách khám chính thức, bạn sẽ được thông báo.</p>

			<div class="mt-1 text-end">
				<button type="submit" class="btn btn-primary">Đặt hẹn</button>
			</div>
		</form>
	)
}

const CheckupRegisterPage = () => {
	return (
		<div class="page-panel mt-3 p-5 d-flex justify-content-center align-items-center">
			<CheckupSignup></CheckupSignup>
		</div>
	);
};

export default CheckupRegisterPage;
