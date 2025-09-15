// script.js

const schemes = [
    {
        name: "Pradhan Mantri Jan Dhan Yojana",
        description: "Pradhan Mantri Jan Dhan Yojana (PMJDY) is a government program started in 2014 to help every household in India open a bank account. It provides access to basic financial services like savings, insurance, and loans. The scheme also offers benefits like a debit card, accident insurance, and overdraft facility.",
        link: "https://pmjdy.gov.in",
        filters: {
            age: [18, 60],
            income: [0, 250000],
            employment: ["unemployed", "self-employed", "student"],
            gender: ["male", "female", "other"],
            location: "all"
        }
    },
    {
        name: "Pradhan Mantri Mudra Yojana",
        description: "Pradhan Mantri Mudra Yojana (PMMY) is a government scheme in India that provides loans to small businesses and entrepreneurs. These loans, up to ₹10 lakh, help support startups, expand businesses, and create jobs. The loans are offered under three categories: Shishu (up to ₹50,000), Kishor (₹50,001 to ₹5 lakh), and Tarun (₹5 lakh to ₹10 lakh).",
        link: "https://www.mudra.org.in",
        filters: {
            age: [18, 65],
            income: [0, 1000000],
            employment: ["self-employed"],
            gender: ["male", "female", "other"],
            location: "all"
        }
    },
    {
        name: "Pradhan Mantri Awas Yojana",
        description: "Pradhan Mantri Awas Yojana (PMAY) is a government scheme in India aimed at providing affordable housing to all by 2024. It offers financial assistance, subsidies, and loans to help economically weaker sections, low-income groups, and middle-income groups buy or build homes. The scheme has two parts: Urban (PMAY-U) and Rural (PMAY-G).",
        link: "https://pmaymis.gov.in",
        filters: {
            age: [18, 70],
            income: [0, 600000],
            employment: ["employed", "self-employed", "unemployed"],
            gender: ["male", "female", "other"],
            location: "all"
        }
    },
    {
        name: "Sukanya Samriddhi Yojana",
        description: "Sukanya Samriddhi Yojana (SSY) is a government savings scheme in India designed to secure the future of girl children. Parents can open this account for their daughters below 10 years of age and save for their education and marriage. The scheme offers high interest rates, tax benefits, and allows deposits up to ₹1.5 lakh annually, with the account maturing after 21 years or when the girl gets married after 18 years.",
        link: "https://www.indiapost.gov.in/Financial/Pages/Content/Sukanya-Samriddhi-Account.aspx",
        filters: {
            age: [0, 10],
            income: [0, 1500000],
            employment: ["any"],
            gender: ["female"],
            location: "all"
        }
    },
    {
        name: "Pradhan Mantri Awas Yojana (PMAY)",
        description: "Pradhan Mantri Awas Yojana (PMAY) is an Indian government scheme aiming to provide affordable housing for all by 2024. It offers subsidies on home loans for economically weaker sections, low-income groups, and middle-income groups to build, buy, or renovate homes. The scheme has two parts: PMAY-Urban (PMAY-U) for cities and PMAY-Gramin (PMAY-G) for rural areas",
        link: "http://pmaymis.gov.in",
        filters: {
            age: [18,50],
            income: [0,300000],
            employment: ["employed"],
            gender: ["female","male","other"],
            location: "rural"
        }
    },
    {
        name:"Janani Suraksha Yojana (JSY)",
        description:" Janani Suraksha Yojana (JSY) is a government scheme in India that provides financial assistance to pregnant women from Below Poverty Line (BPL) families and those in rural areas. The scheme encourages institutional deliveries by offering cash incentives for giving birth in government health facilities. The goal is to reduce maternal and infant mortality rates by ensuring safe childbirth.",
        link : "www.nhm.gov.in",
        filters: {
            age: [19, 50],
            income: [0, 20000],
            employment: ["any"],
            gender: ["female"],
            location: "all"
        }
    },     
    {
        name: "mahatma Gandhi National Rural Employment Guarantee Scheme",
        description: "The Mahatma Gandhi National Rural Employment Guarantee Scheme (MGNREGS) is a government program in India that provides at least 100 days of guaranteed wage employment each year to rural households. It aims to improve rural livelihoods by offering unskilled manual work, such as building roads, wells, and other community assets, while reducing poverty and unemployment.",
        link: "https://mahaegs.maharashtra.gov.in/en/",
        filters: {
            age: [18,50],
            income: [0, 1500000],
            employment: ["unemployed"],
            gender: ["female","male","other"],
            location: "rural"
        }
    },
    {
        name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
        description: "The Indira Gandhi National Old Age Pension Scheme (IGNOAPS) provides financial assistance to senior citizens aged 60 years and above belonging to Below Poverty Line (BPL) households. Beneficiaries aged 60-79 years receive ₹200 per month, while those aged 80 and above receive ₹500 per month to support their basic needs.",
        link: "https://nsap.nic.in",
        filters: {
            age: [60,100],
            income: [0, 25000],
            employment: ["unemployed","self-employed"],
            gender: ["female","male","other"],
            location: "all"
        }
    },
    {
        name: "National Social Assistance Programme (NSAP)",
        description: "The National Social Assistance Programme (NSAP) is a welfare initiative aimed at providing financial support to elderly individuals, widows, and persons with disabilities from Below Poverty Line (BPL) households. It includes several sub-schemes like old-age pensions, widow pensions, and disability pensions to ensure a basic standard of living for vulnerable sections of society.",
        link: "https://nsap.nic.in",
        filters: {
            age: [40,100],
            income: [0, 25000],
            employment: ["unemployed","self-employed"],
            gender: ["female","male","other","widow"],
            location: "all"
        }
    },

    {
        name: "Atal Pension Yojana",
        description:"Atal Pension Yojana (APY) is a government scheme in India that provides a guaranteed monthly pension for people in the unorganized sector. Individuals aged 18-40 can join by making regular contributions until the age of 60. Depending on the contributions, the pension amount ranges from ₹1,000 to ₹5,000 per month.",
        link: "https://npscra.nsdl.co.in/nsdl/scheme-details/APY.php",
        filters: {
            age: [18, 40],
            income: [0, 500000],
            employment: ["unemployed", "self-employed", "employed"],
            gender: ["male", "female", "other"],
            location: "all"
        }
    }
];

document.getElementById('yojana-form').addEventListener('submit', function (e) {
    e.preventDefault();
    // Get user inputs
    const age = parseInt(document.getElementById('age').value);
    const income = parseInt(document.getElementById('income').value);
    const employment = document.getElementById('employment').value;
    const gender = document.getElementById('gender').value.toLowerCase();
    const location = document.getElementById('location').value.toLowerCase();

    // Filter schemes
    const applicableSchemes = schemes.filter(scheme => {
        // Age filter
        const ageEligible = age >= scheme.filters.age[0] && age <= scheme.filters.age[1];

        // Income filter
        const incomeEligible = income >= scheme.filters.income[0] && income <= scheme.filters.income[1];

        // Employment filter
        const employmentEligible = scheme.filters.employment.includes("any") || scheme.filters.employment.includes(employment);

        // Gender filter
        const genderEligible = scheme.filters.gender.includes("any") || scheme.filters.gender.includes(gender);

        // Location filter (simplified)
        const locationEligible = scheme.filters.location === "all" || scheme.filters.location.toLowerCase() === location;

        return ageEligible && incomeEligible && employmentEligible && genderEligible && locationEligible;
    });

    displayResults(applicableSchemes);
});

function displayResults(schemes) {
    const resultsSection = document.getElementById('results');
    resultsSection.innerHTML = '';

    if (schemes.length === 0) {
        resultsSection.innerHTML = '<p>No applicable Yojanas found based on the provided information.</p>';
        return;
    }

    schemes.forEach(scheme => {
        const schemeDiv = document.createElement('div');
        schemeDiv.classList.add('yojana');
        schemeDiv.innerHTML = `
            <h3>${scheme.name}</h3>
            <p>${scheme.description}</p>
            <a href="${scheme.link}" target="_blank">Learn More</a>
        `;
        resultsSection.appendChild(schemeDiv);
    });
}
