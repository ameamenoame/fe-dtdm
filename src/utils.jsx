function _pad_zero(str) {
	return String(str).padStart(2, '0');
}

export function server_timestamp_to_date(ts) {
	return new Date(ts * 1e3);
}

export function to_pretty_date_value(timestamp) {
	let date = new Date(timestamp * 1e3);
	return `${date.getDate()}/${date.getMonth()}/${date.getFullYear()}`;
}

export function to_input_date_value(timestamp) {
	let date = new Date(timestamp * 1e3);
	const final = `${date.getFullYear()}-${_pad_zero(date.getMonth() + 1)}-${_pad_zero(date.getDate())}T${_pad_zero(date.getHours())}:${_pad_zero(date.getMinutes())}`;
	return final;
}

// Create server-compatible timestamp from JS Date object
export function get_server_timestamp(date) {
	const timestamp = (new Date(date)).getTime() / 1e3;
	return timestamp;
}

export function get_user_ids(user_object_list) {
	return user_object_list.map((val) => {
		return val.id;
	});
}

export function is_response_ok(res) {
	return res && res.data.error === null;
}

export function alert_user(text) {
	alert(text);
}

export function get_money_text(text) {
	if (text === undefined ) return '';
	return text.toLocaleString() + "đ";
}

export function get_role_text(role) {
	switch (role) {
		case 0:
			return "Binh thuong";
		case 1:
			return "Benh nhan";
		case 2:
			return "Y ta";
		case 3:
			return "Bac si";
		case 4:
			return "Quan ly";
		case 5:
			return "Admin";
		default:
			return "Binh thuong";
	}
}

export function role_can_view(role) {
	return role >= 2;
}

export function role_can_write(role) {
	return role >= 3;
}
