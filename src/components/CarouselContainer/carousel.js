import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const carouselImages = [
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740719965/easy_qw4qsc.webp",
    imageName: "1",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1742558120/DALL_E_2025-03-21_17.24.36_-_A_vibrant_advertisement_for_Easy-Fish_a_fresh_fish_delivery_service._The_ad_features_a_clean_modern_design_with_high-quality_images_of_fresh_fish_gz0hzg.webp",
    imageName: "2",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1742558220/DALL_E_2025-03-21_17.26.38_-_A_professional_advertisement_for_Easy-Fish_a_fresh_fish_delivery_service._The_design_is_clean_and_modern_featuring_high-quality_images_of_fresh_fi_nxc2xt.webp",
    imageName: "3",
  },
];
const settings = {
  slidesToShow: 1,
  slidesToScroll: 1,
  dots: false,
  arrows: true,
  autoplaySpeed: 3000,
  autoplay: true,
};
export const CarouselContainer = () => {
  return (
    <div style={{ width: "90%" }}>
      <Slider {...settings}>
        {carouselImages.map((eachItem) => (
          <img key={eachItem.imageName} src={eachItem.imageUrl} width="90%" height="auto" className="easy-fish-image"/>
        ))}
      </Slider>
    </div>
  );
};
