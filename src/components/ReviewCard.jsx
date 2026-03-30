import { star } from "../assets/icons"

const ReviewCard = ({imgURL, customerName, rating, feedback}) => {
  return (
    <div className="flex flex-col justify-center items-center gap-6">     
            <img 
            src={imgURL}
            width={120}
            height={120}
            className="object-contain rounded-full"
            />

        <p className="info-text max-w-sm text-center">{feedback}</p>
        <div className="flex gap-2.5">
            <img src={star}
            alt="star"
            width={24}
            height={24}
            className="object-contain m-0"
            />
            <span className="info-text">{`(${rating})`}</span>
        </div>
        <h3 className="text-3xl font-bold font-montserrat ">{customerName}</h3>
    </div>
  )
}

export default ReviewCard