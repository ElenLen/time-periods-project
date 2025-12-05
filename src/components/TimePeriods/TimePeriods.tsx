import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import { gsap } from 'gsap';
import { TimePeriod, PointCoordinates, CircleState } from './types';
import styles from './TimePeriods.module.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface TimePeriodsProps {
    data: TimePeriod[];
}

const TimePeriods: React.FC<TimePeriodsProps> = ({ data }) => {
    const [circleState, setCircleState] = useState<CircleState>({
        rotation: 0,
        activeIndex: 0
    });
    const [points, setPoints] = useState<PointCoordinates[]>([]);
    const [swiperInstance, setSwiperInstance] = useState<any>(null);

    const circleRef = useRef<HTMLDivElement>(null);
    const numbersRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const centerContentRef = useRef<HTMLDivElement>(null);
    const pointsRef = useRef<(HTMLButtonElement | null)[]>([]);

    // Рассчитываем позиции точек на окружности
    useEffect(() => {
        const calculatePoints = (): PointCoordinates[] => {
            const count = data.length;
            const radius = window.innerWidth < 769 ? 155 : 265; // Меньший радиус для мобильных
            const centerX = window.innerWidth < 769 ? 165 : 285;
            const centerY = window.innerWidth < 769 ? 165 : 285;

            return Array.from({ length: count }, (_, index) => {
                // Начальный угол для первой точки в правом верхнем углу (45 градусов)
                const startAngle = 45;
                const angle = (index * 360 / count + startAngle) % 360;
                const radian = (angle * Math.PI) / 180;

                return {
                    x: centerX + radius * Math.cos(radian),
                    y: centerY + radius * Math.sin(radian),
                    angle: angle
                };
            });
        };

        setPoints(calculatePoints());
    }, [data.length]);

    // Анимация переключения периода
    const handlePeriodClick = (index: number) => {
        if (index === circleState.activeIndex) return;

        // Рассчитываем целевой угол поворота
        const targetRotation = -points[index].angle + 45;
        const centerTargetRotation = -targetRotation; // Противоположный поворот для центра

        // Анимация круга
        gsap.to(circleRef.current, {
            rotation: targetRotation,
            duration: 1,
            ease: "power2.inOut",
            transformOrigin: "center center"
        });

        // Анимация центрального содержимого (поворот в противоположную сторону)
        if (centerContentRef.current) {
            gsap.to(centerContentRef.current, {
                rotation: centerTargetRotation,
                duration: 1,
                ease: "power2.inOut",
                transformOrigin: "center center"
            });
        }

        // Анимация точек (поворот в противоположную сторону)
        pointsRef.current.forEach((point, pointIndex) => {
            if (point) {
                gsap.to(point, {
                    rotation: centerTargetRotation,
                    duration: 1,
                    ease: "power2.inOut",
                    transformOrigin: "center center"
                });
            }
        });

        // Анимация чисел
        if (numbersRef.current) {
            gsap.fromTo(numbersRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5 }
            );
        }

        // Анимация заголовка
        if (titleRef.current) {
            gsap.fromTo(titleRef.current,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.5 }
            );
        }

        setCircleState({
            rotation: targetRotation,
            activeIndex: index
        });
    };

    // Навигация для мобильных
    const handleNext = () => {
        if (swiperInstance && !swiperInstance.isEnd) {
            swiperInstance.slideNext();
        }
    };

    const handlePrev = () => {
        if (swiperInstance && !swiperInstance.isBeginning) {
            swiperInstance.slidePrev();
        }
    };

    const currentPeriod = data[circleState.activeIndex];

    return (
        <div className={styles.timePeriods}>
            <div className={styles.container}>
                <h1 className={styles.mainTitle}>Исторические даты</h1>

                <div className={styles.circleContainer}>
                    <div
                        className={styles.circle}
                        ref={circleRef}
                        style={{ transform: `rotate(${circleState.rotation}deg)` }}
                    >
                        {/* Основной круг */}
                        <svg className={styles.circleSvg} viewBox="0 0 330 330">
                            <circle
                                cx="165"
                                cy="165"
                                r="155"
                                fill="none"
                                stroke="#42567A"
                                strokeWidth="1"
                                strokeOpacity="0.2"
                            />

                            {/* Линии к активной точке */}
                            {points.map((point, index) => (
                                <line
                                    key={index}
                                    x1="165"
                                    y1="165"
                                    x2={point.x}
                                    y2={point.y}
                                    stroke="#42567A"
                                    strokeWidth="1"
                                    strokeOpacity={index === circleState.activeIndex ? 0.5 : 0}
                                    className={styles.radiusLine}
                                />
                            ))}
                        </svg>

                        {/* Интерактивные точки с датами */}
                        {points.map((point, index) => (
                            <button
                                key={index}
                                ref={el => pointsRef.current[index] = el}
                                className={`${styles.point} ${index === circleState.activeIndex ? styles.pointActive : ''}`}
                                style={{
                                    left: `${point.x}px`,
                                    top: `${point.y}px`,
                                }}
                                onClick={() => handlePeriodClick(index)}
                            >
                                <span className={styles.pointNumber}>{index + 1}</span>
                                <div className={styles.pointDate}>
                                    {data[index].startYear}
                                </div>
                                <div className={styles.pointTooltip}>
                                    {data[index].startYear}-{data[index].endYear}
                                </div>
                            </button>
                        ))}

                        {/* Центральное содержимое */}
                        <div
                            className={styles.centerContent}
                            ref={centerContentRef}
                        >
                            <div className={styles.years} ref={numbersRef}>
                                <span className={styles.startYear}>{currentPeriod.startYear}</span>
                                <span className={styles.endYear}>{currentPeriod.endYear}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Нижняя секция с заголовком и слайдером */}
                <div className={styles.bottomSection}>
                    <div className={styles.titleContainer}>
                        <div className={styles.currentNumber}>
                            0{circleState.activeIndex + 1}/0{data.length}
                        </div>
                        <h2 className={styles.periodTitle} ref={titleRef}>
                            {currentPeriod.title}
                        </h2>
                    </div>

                    <div className={styles.sliderContainer}>
                        <Swiper
                            modules={[Navigation, Pagination]}
                            navigation={{
                                nextEl: `.${styles.swiperButtonNext}`,
                                prevEl: `.${styles.swiperButtonPrev}`,
                            }}
                            pagination={{
                                clickable: true,
                                el: `.${styles.swiperPagination}`,
                                bulletClass: styles.swiperPaginationBullet,
                                bulletActiveClass: styles.swiperPaginationBulletActive,
                            }}
                            slidesPerView={1}
                            spaceBetween={20}
                            className={styles.swiper}
                            onSwiper={setSwiperInstance}
                            breakpoints={{
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 20
                                },
                                769: {
                                    slidesPerView: 3,
                                    spaceBetween: 80
                                }
                            }}
                        >
                            {currentPeriod.events.map((event, index) => (
                                <SwiperSlide key={index} className={styles.slide}>
                                    <div className={styles.eventYear}>{event.year}</div>
                                    <div className={styles.eventDescription}>{event.description}</div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className={styles.sliderControls}>
                            {/* Мобильная пагинация */}
                            <div className={styles.mobilePagination}>
                <span className={styles.mobilePaginationCurrent}>
                  {String(circleState.activeIndex + 1).padStart(2, '0')}
                </span>
                                <span className={styles.mobilePaginationTotal}>
                  /{String(data.length).padStart(2, '0')}
                </span>
                            </div>

                            {/* Точечная пагинация */}
                            <div className={styles.swiperPagination} />

                            {/* Мобильная навигация */}
                            <div className={styles.mobileNavigation}>
                                <button
                                    className={styles.mobileNavButton}
                                    onClick={handlePrev}
                                    disabled={circleState.activeIndex === 0}
                                >
                                    ←
                                </button>
                                <button
                                    className={styles.mobileNavButton}
                                    onClick={handleNext}
                                    disabled={circleState.activeIndex === data.length - 1}
                                >
                                    →
                                </button>
                            </div>

                            {/* Десктоп навигация */}
                            <div className={styles.navigationButtons}>
                                <button className={`${styles.swiperButton} ${styles.swiperButtonPrev}`}>
                                    ←
                                </button>
                                <button className={`${styles.swiperButton} ${styles.swiperButtonNext}`}>
                                    →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TimePeriods;