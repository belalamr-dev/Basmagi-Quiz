// «نشر على المنصة» for visitors who are not admins: the same menu row, leading to the join request form.
import { openAdminRequestForm } from "../../components/log-in/sign-in.js";

export const PUBLISH_REQUEST_REASON =
  "النشر على المنصة متاح للمشرفين. قدّم طلب انضمام، وبعد الموافقة تستطيع نشر محتواك من «محتواي».";

export const openPublishRequest = () => openAdminRequestForm(PUBLISH_REQUEST_REASON);
