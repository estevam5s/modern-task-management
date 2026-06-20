import AdminApp from "@/components/admin/admin-app"

export const dynamic = "force-dynamic"
export const metadata = { title: "Admin · Donezo", robots: { index: false } }

export default function AdminCatchAll() {
  return <AdminApp />
}
