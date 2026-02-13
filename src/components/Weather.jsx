
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "../redux/slices/weatherSlice";

export default function Weather() {
    const [t, i18n] = useTranslation();
    const dispatch = useDispatch();
    const { data: temp, isLoading, error } = useSelector((state) => state.weather);

    const getWeatherDescription = (code) => {
        const weatherMap = {
            0: { emoji: "☀️", key: "clear" },
            1: { emoji: "🌤", key: "mostlyClear" },
            2: { emoji: "⛅", key: "partlyCloudy" },
            3: { emoji: "☁️", key: "cloudy" },
            45: { emoji: "🌫", key: "fog" },
            61: { emoji: "🌧", key: "lightRain" },
            63: { emoji: "🌧", key: "moderateRain" },
            65: { emoji: "🌧", key: "heavyRain" },
            71: { emoji: "❄️", key: "snowfall" },
            95: { emoji: "⛈", key: "thunderstorm" }
        };
        const weather = weatherMap[code];
        return weather ? `${weather.emoji} ${t(weather.key)}` : t('unknown');
    };

    const [lang, setLang] = useState('en');
    const handleChangeLan = () => {
        if(lang === 'ar') setLang('en');
        else setLang('ar');
    };

    useEffect(() => {
        i18n.changeLanguage(lang);
        document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.body.style.textAlign = lang === 'ar' ? 'right' : 'left';
    }, [lang]);

    useEffect(() => {
        const promise = dispatch(fetchWeather());
        console.log(promise);
        return () => {
            promise.abort();
        };
    }, [dispatch]);

    if (isLoading) return <div className="text-white text-center mt-20 text-2xl">Loading...</div>;
    if (error) return <div className="text-red-400 text-center mt-20 text-2xl">Error: {error}</div>;

    return (
        <div className="w-90 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  text-white">
            <div className="bg-[#0a3f9e] rounded-xl p-3 shadow-2xl">
                <div className="flex">
                    <h1 className="text-7xl">{t('cairo')}</h1>
                    <p className="flex items-end mr-4">{temp&&temp.current.time.split("T")[0]}</p>
                </div>
                <hr />
                    <div className="flex">
                        <div className="temp flex-1">
                            <div className="flex items-center">
                                <div className="text-8xl">
                                    {temp&&<div>{temp.current.temperature_2m}</div>}
                                </div> 
                            </div>
                            <p>{temp && getWeatherDescription(temp.current.weathercode)}</p>
                            <p className="text-xl">{t('low')} {temp&&temp.daily.temperature_2m_min[0]} - {t('high')} {temp&&temp.daily.temperature_2m_max[0]}</p>
                        </div>
                        <div className="text-9xl flex-1 text-center mt-5">{temp && getWeatherDescription(temp.current.weathercode).split(' ')[0]}</div>
                    </div>
            </div>          
            <div className="text-left"><button className="" onClick={handleChangeLan}>{lang === 'ar' ? t('english') : t('arabic')}</button></div> 
        </div>
    );
}
