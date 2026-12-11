import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import OrderButton from "../../components/OrderButton.jsx";
import ProductPrice from "../../components/ProductPrice.jsx";
import { featuredProducts } from "../../data/featuredProducts.js";
import { useLanguage } from "../../i18n/languageContext.js";
import { selectActiveProductId } from "../../store/orderSlice.js";
import "./Home.css";

const slideCount = featuredProducts.length;

export default function Home() {
  const { t, productText, formatNumber } = useLanguage();
  const activeOrderProductId = useSelector(selectActiveProductId);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isPlaying || isHovered || activeOrderProductId) {
      return;
    }

    const timer = window.setTimeout(
      () => setActiveIndex((index) => (index + 1) % slideCount),
      5000,
    );

    return () => window.clearTimeout(timer);
  }, [activeIndex, activeOrderProductId, isHovered, isPlaying]);

  return (
    <section
      className="home-hero"
      aria-label={t("featured")}
      aria-roledescription={t("carousel")}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible")) {
          setIsPlaying(false);
        }
      }}
    >
      <div className="hero-slides" aria-live={isPlaying && !isHovered ? "off" : "polite"}>
        {featuredProducts.map((product, index) => {
          const isActive = index === activeIndex;
          const { name, description } = productText(product);

          return (
            <article
              key={product.id}
              className={`hero-slide${isActive ? " hero-slide-active" : ""}`}
              data-accent={product.accent}
              aria-roledescription={t("slide")}
              aria-label={t("slideNumber", { number: formatNumber(index + 1), total: formatNumber(slideCount), name })}
              inert={!isActive}
            >
              <div className="hero-slide-content">
                <p className="hero-product-name">
                  <span className="hero-product-icon" aria-hidden="true">{product.icon}</span>
                  {t("comboDeal")}
                </p>
                <h1 className="hero-title">{name}</h1>
                <p className="hero-description">{description}</p>
                <ProductPrice
                  originalPrice={product.originalPrice}
                  promotionPrice={product.promotionPrice}
                />
                <OrderButton product={product} className="hero-order" />
              </div>
              <div className="hero-slide-art">
                <img
                  className="hero-slide-image"
                  src={product.image}
                  alt=""
                  fetchPriority={index === 0 ? "high" : "low"}
                />
                <span className="hero-question-block" aria-hidden="true">?</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="hero-pagination" role="group" aria-label={t("chooseOffer")}>
        {featuredProducts.map((product, index) => (
          <button
            key={product.id}
            type="button"
            className="hero-dot"
            aria-label={t("showOffer", { name: productText(product).name })}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => {
              setActiveIndex(index);
              setIsPlaying(false);
            }}
          />
        ))}
      </div>
    </section>
  );
}
