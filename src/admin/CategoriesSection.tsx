import { useAdmin } from "./admin"
import { NameCollection } from "./Collection"

/** Danh mục dùng chung cho app và tài liệu */
export function CategoriesSection() {
  return <NameCollection title="Danh mục" noun="danh mục" path="/categories" items={useAdmin().data.categories} />
}
