import Header from '../components/layout/header'
import Profile from '../components/profile/profile'
import Companies from '../components/company/companies'
import InterfaceSetting from '../components/profile/interfaceSetting'


export default function ProfilePage() {
  return (
    <div className="">
      <Header title="Настройки" />
      <div className="grid-container-2-col">
        <Profile />
        <InterfaceSetting />

        <Companies />

    
      </div>
    </div>
  )
}
