import { useState, useEffect } from "react";
import { MedsEditor } from "./MedsCreatePage";
import { is_response_ok } from "./utils";
import { alert_user } from "./utils";
import { getMed, updateMeds } from "./urls";
import { useNavigate, useParams } from "react-router";


const MedsDetailPage = () => {
	const [name, setName] = useState('');
	const [price, setPrice] = useState(0);

	const [unit, setUnit] = useState({});

	const params = useParams();
	const id = params.id;

	const navigate = useNavigate();

	const _updateMed = async () => {
		const res = await updateMeds(id, name, unit.id, price);
		if (is_response_ok(res)) {
			alert_user(" Cập nhật thuốc thành công");
			navigate("/meds");
		} else {
			alert_user(" Cập nhật thuốc thất bại");
		}
	};

	useEffect(() => {
		const foo = async () => {
			const res = await getMed(id);
			if (is_response_ok(res)) { 
				setName(res.data.data.name);
				setPrice(res.data.data.price);
				setUnit({
					id: res.data.data.unit_id,
					name: res.data.data.unit
				});
			} else {
				alert_user("Không thể lấy thông tin thuốc");
			}
		};
		foo();
	}, []);

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Tạo thuốc</h1>
			<hr />
			<div class="w-50 align-self-center">
				<MedsEditor name={name} setName={setName} price={price} setPrice={setPrice} callback={_updateMed}
				unit={unit} setUnit={setUnit}
				></MedsEditor>
			</div>
		</div>
	);


};

export default MedsDetailPage;
