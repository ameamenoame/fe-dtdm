import axios from 'axios';

import { getUserFromLocalStorage } from './Login';
import { get_server_timestamp } from './utils';


export const instance = axios.create({
	baseURL: import.meta.env.VITE_BE_URL
});

export function setAccessToken(token) {
	instance.defaults.headers.common["Authorization"] = "Bearer " + token;
	instance.defaults.headers.post["Authorization"] = "Bearer " + token;
	instance.defaults.headers.post["Content-Type"] = "application/json";
}

export function unsetAccessToken() {
	instance.defaults.headers.common["Authorization"] = "";
	instance.defaults.headers.post["Authorization"] = "";
}

{
	const userdata = getUserFromLocalStorage();
	if (userdata !== null) {
		setAccessToken(userdata.access_token);
	}
}

export async function getCheckup(id) {
	return await instance.get("/checkup/" + id);
}

export async function getCheckups() {
	return await instance.get("/checkups");
}

export async function getPatients(name) {
	return await instance.get(`/users?role=1&name=${name}`);
}

export async function createCheckup(date, users, creator_id) {
	return await instance.post(
		"/checkup/create/",
		{
			created_by: creator_id,
			users: users,
			date: date
		}
	);
}

export async function updateCheckup(id, date, users) {
	return await instance.put(
		"/checkup/" +id,
		{
			date:date,
			users:users
		}
	);
}

export async function deleteCheckup(id) {
	return await instance.delete(
		"/checkup/" + id
	);
}

export async function login(username, password) {
	return await instance.post("/login", {
		username: username,
		password: password
	});
}

export async function getMeds() {
	return await instance.get("/medicines");
}

export async function createPrescription(to, assessment, symptoms, date, meds) {
	return await instance.post("/prescription", {
		to,
		assessment,
		symptoms,
		date,
		meds
	});
}

export async function getPrescriptions(by) {
	return await instance.get("/prescriptions");
}

export async function getPrescriptionsTo(to) {
	return await instance.get(`/user/${to}/prescriptions` );
}

export async function getPrescription(id) {
	return await instance.get("/prescription/" + id);
}

export async function deletePrescription(id) {
	return await instance.delete("/prescription/" + id);
}

export async function updatePrescription(id, prescribed_to, assessment, symptoms, meds) {
	return await instance.put("/prescription/" + id, {
		prescribed_to,
		assessment,
		symptoms,
		meds
	});
}

export async function getUserDetail(id) {
	return await instance.get("/user/" + id);
}

export async function registerUser(fullName, username, password, birthDate, email, sex, phone) {
	return await instance.post("/register", {
		fullName,
		username,
		password,
		birthDate: get_server_timestamp(birthDate),
		email,
		sex,
		phone
	});
}

export async function registerCheckupList(date, reason) {
	try {
		return await instance.post("/checkup/register", {
			date: get_server_timestamp(date),
			reason: reason.trim()
		});
	} catch(e) {
		return;
	}
}

export async function getCheckupSignups(date) {
	try {
		return await instance.get("/checkup/signups?date=" + get_server_timestamp(date));
	} catch(e) {
		return;
	}
}

export async function createBill(billed_to, prescription_id, prescription_fee) {
	try  {
		return await instance.post("/bill" ,{
			billed_to: parseInt(billed_to),
			prescription_id: parseInt(prescription_id),
			prescription_fee: parseInt(prescription_fee)
		});
	} catch(e ) {
		return;
	}
}

export async function getBills() { 
	try {
		return await instance.get("/bills");
	} catch(e) {
		return;
	}
}

export async function getBill(id) {
	try{
		return await instance.get("/bill/" + id);
	} catch(e) {
		return;
	}
}

export async function deleteBill(id) {
	try {
		return await instance.delete("/bill/" + id);
	} catch(e) {
		return;
	}
}

export async function getRevenueReports(from, to) {
	try {
		from = get_server_timestamp(from);
		to = get_server_timestamp(to);
		return await instance.get(`/reports/revenue?from=${from}&to=${to}`);
	} catch (e) {
		return;
	}
}

export async function getMedsReports(from, to) {
	try {
		from = get_server_timestamp(from);
		to = get_server_timestamp(to);
		return await instance.get(`/reports/meds?from=${from}&to=${to}`);
	} catch (e) {
		return;
	}
}

export async function getConfigs() {
	try {
		return await instance.get('/configs');
	} catch(e) {
		return;
	}
}

export async function getConfig(name) {
	try {
		return await instance.get('/config?name=' + name);
	} catch(e) {
		return;
	}
}

export async function updateConfig(name, value) {
	try {
		return await instance.put("/configs/update", {
			name,
			value
		});
	} catch(e) {
		return;
	}
}

export async function getUnits() {
	try {
		return await instance.get("/units");
	} catch(e) {
		return;
	}
}

export async function createMeds(name, unit_id, price) {
	try {
		return await instance.post("/medicine", {
			name,
			unit_id,
			price
		});
	} catch(e) {
		return;
	}
}

export async function updateMeds(id, name, unit_id, price) {
	try {
		return await instance.put("/medicines/" + id, {
			name,
			unit_id,
			price
		});
	} catch(e) {
		return;
	}
}

export async function getMed(id) {
	try {
		return await instance.get("/medicines/" + id);
	} catch(e) {
		return;
	}
}

export async function createUnit(name) {
	try {
		return await instance.post("/unit", {
			name
		});
	} catch(e) {
		return;
	}
}

