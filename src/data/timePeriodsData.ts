import { TimePeriod } from '../components/TimePeriods/types';

export const timePeriodsData: TimePeriod[] = [
    {
        id: 1,
        startYear: 2015,
        endYear: 2022,
        title: "Космические исследования и технологии",
        events: [
            { year: 2015, description: "13 сентября — частное солнечное затмение, видимое в Южной Африке и части Антарктиды" },
            { year: 2016, description: "Телескоп «Хаббл» обнаружил самую удалённую из всех обнаруженных галактик" },
            { year: 2017, description: "Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi" }
        ]
    },
    {
        id: 2,
        startYear: 2010,
        endYear: 2014,
        title: "Развитие цифровых технологий",
        events: [
            { year: 2010, description: "Запуск первого iPad компанией Apple" },
            { year: 2011, description: "Релиз AngularJS - фреймворка для веб-приложений" },
            { year: 2012, description: "Instagram приобретен Facebook за 1 миллиард долларов" }
        ]
    },
    {
        id: 3,
        startYear: 2005,
        endYear: 2009,
        title: "Социальные сети и мобильные технологии",
        events: [
            { year: 2005, description: "Основание YouTube" },
            { year: 2006, description: "Создание Twitter" },
            { year: 2007, description: "Презентация первого iPhone" }
        ]
    },
    {
        id: 4,
        startYear: 2000,
        endYear: 2004,
        title: "Начало цифровой эры",
        events: [
            { year: 2000, description: "Пузырь доткомов достиг пика и лопнул" },
            { year: 2001, description: "Основание Wikipedia" },
            { year: 2002, description: "Рождение социальной сети LinkedIn" }
        ]
    },
    {
        id: 5,
        startYear: 1995,
        endYear: 1999,
        title: "Интернет революция",
        events: [
            { year: 1995, description: "Основание Amazon и eBay" },
            { year: 1996, description: "Запуск браузера Netscape Navigator 3.0" },
            { year: 1997, description: "Появление JavaScript 1.1" }
        ]
    },
    {
        id: 6,
        startYear: 1990,
        endYear: 1994,
        title: "Зарождение веб-технологий",
        events: [
            { year: 1990, description: "Тим Бернерс-Ли создал первый веб-браузер" },
            { year: 1991, description: "Появление первого веб-сайта info.cern.ch" },
            { year: 1992, description: "Запуск первой веб-камеры в Кембридже" }
        ]
    },
    {
        id: 7,
        startYear: 1985,
        endYear: 1989,
        title: "Персональные компьютеры",
        events: [
            { year: 1985, description: "Выпуск Microsoft Windows 1.0" },
            { year: 1986, description: "Основание компании Pixar" },
            { year: 1987, description: "Появление языка программирования Perl" }
        ]
    },
    {
        id: 8,
        startYear: 1980,
        endYear: 1984,
        title: "Ранние компьютерные технологии",
        events: [
            { year: 1980, description: "Запуск первого жесткого диска на 1 ГБ" },
            { year: 1981, description: "Презентация IBM Personal Computer" },
            { year: 1982, description: "Основание компании Adobe Systems" }
        ]
    }
];