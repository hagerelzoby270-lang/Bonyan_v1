import Styles from "./CardStatus.module.css"
function CardStatus({counter,title,icon}){


return (

<>
{/* parent */}
  <div className={`${Styles.cardStatus } d-flex align-items-center `}>
              {/* Icon */}
              <div className={`${Styles.icon} w-100 d-flex align-items-center justify-content-center`}>
             {icon}
              </div>

              <div className={`${Styles.info} w-100 d-flex flex-column justify-content-center align-items-center gap-2`}>
                <span className={Styles.counter}>{counter}</span>
                <span className={Styles.title}>{title}</span>
              </div>
            </div>
</>





)


};
export default CardStatus;