import Header from '../components/layout/header'
import CompanyCard from '../components/company/companyCard'
import CompanyForm from '../components/modals/companyForm'
export default function CompanyPage() {
  return (
    <div>
      <Header title="Mои задачи" placeholder="поиск задач" />
      <div className="company-card-container">
        <CompanyCard />
        <CompanyForm/>
      </div>
    </div>
  )
}
