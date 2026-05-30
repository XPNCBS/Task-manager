import '../../styles/modals/companyForm.css'

import useBackgtoundColor from '../../hooks/useBackgtoundColor'
export default function CompanyForm(){

const color = useBackgtoundColor((state) => state.color)
    return(
        <form className="company-form" action="" style={{ backgroundColor: color }}>
        <header className="company-form-header"> <h2 className="company-form-title">Создать компанию</h2></header>
       <section className="company-form-section">
        <div className="company-form-warning">
            <h3 className="company-form-warning-title">Внимание!</h3>
            <p className="company-form-warning-text">Компании никак не связаны между собой. <br />
                В новую компанию нужно будет приглашать сотрудников.
            </p>

        </div>
        <input className="company-form-input" type="text" placeholder="Название компании"/>
        </section>
        <footer className="company-form-footer"><button className="company-form-button" type="submit">Создать</button></footer>
        </form>



    )
}