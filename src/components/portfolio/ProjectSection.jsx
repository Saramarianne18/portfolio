import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    num: "01",
    title: "Financial Fraud Detection System",
    tech: "Python • SQL • Power BI • Scikit-learn • PostgreSQL",
    desc: "Built an end-to-end fraud detection system using machine learning, SQL analysis, and interactive Power BI dashboards to identify fraudulent credit card transactions.",
    link: "https://github.com/Saramarianne18/financial-fraud-detection-system",
    highlights: [
      "ML model trained on 284,807 transactions with class imbalance handling",
      "SQL queries for fraud amount analysis, high-risk transaction flagging, and KPI tracking",
      "Interactive Power BI dashboard for real-time fraud monitoring",
    ],
  },
  {
    num: "02",
    title: "E-Commerce Sales Analytics",
    tech: "Python • SQL • Pandas • Matplotlib • Seaborn • PostgreSQL",
    desc: "End-to-end analysis of 541,909 e-commerce transactions transforming raw sales data into business insights covering sales performance, customer behavior, and product demand.",
    link: "https://github.com/Saramarianne18/ecommerce-sales-analytics",
    highlights: [
      "Analyzed £10.64M in revenue across 38 countries and 3,922 products",
      "SQL validation queries to cross-check Python analytical findings",
      "Generated PDF executive report with actionable business recommendations",
    ],
  },
  {
    num: "03",
    title: "Customer Segmentation — RFM + K-Means",
    tech: "Python • Pandas • Scikit-learn • Matplotlib • Seaborn",
    desc: "Applied RFM analysis and K-Means clustering to segment customers into VIP, At-Risk, Low-Value, and Inactive groups based on purchasing behavior and spending patterns.",
    link: "https://github.com/Saramarianne18/Customer-Segmentation-Analysis-using-RFM-and-K-Means",
    highlights: [
      "Elbow method used to determine optimal number of clusters",
      "Identified VIP customers for retention and at-risk customers for re-engagement",
      "Actionable marketing strategies per customer segment",
    ],
  },
  {
    num: "04",
    title: "Walmart Sales Forecasting — Time Series",
    tech: "Python • Pandas • Statsmodels • ARIMA • Matplotlib",
    desc: "Time series analysis of Walmart store sales data to identify trends, seasonal patterns, and build forecasting models for future weekly sales prediction.",
    link: "https://github.com/Saramarianne18/Walmart-sales-forecasting-time-series-analysis",
    highlights: [
      "ADF test for stationarity, moving averages, and ARIMA modeling",
      "Analyzed the impact of fuel price, CPI, and unemployment on sales",
      "Forecast model evaluated using MAE metric",
    ],
  },
  {
    num: "05",
    title: "Website Conversion A/B Testing",
    tech: "Python • Statsmodels • SciPy • Pandas • Matplotlib",
    desc: "Statistical hypothesis testing to evaluate whether a new webpage design significantly improved conversion rates compared to the old version.",
    link: "https://github.com/Saramarianne18/Website-Conversion-A-B-Testing-using-Hypothesis-Testing",
    highlights: [
      "Z-Test for proportions with p-value and confidence interval interpretation",
      "Data cleaning pipeline for A/B test data with country-level segmentation",
      "Business recommendation backed by statistical evidence",
    ],
  },
  {
    num: "06",
    title: "Advertising Sales Prediction — Linear Regression",
    tech: "Python • Scikit-learn • Pandas • Matplotlib • Seaborn",
    desc: "Built a Linear Regression model to predict sales based on TV, Radio, and Newspaper advertising budgets, helping businesses optimize marketing spend allocation.",
    link: "https://github.com/Saramarianne18/Advertising-Sales-Prediction-using-Linear-Regression",
    highlights: [
      "Model trained on 200 records with R² score evaluation",
      "Analyzed correlation between each advertising channel and sales",
      "Serialized trained model for reuse and deployment",
    ],
  },
  {
    num: "07",
    title: "Netflix Content Analysis",
    tech: "Python • SQL • Pandas • Matplotlib • PostgreSQL",
    desc: "End-to-end analysis of 8,797 Netflix titles to uncover trends in content distribution, audience targeting, genre popularity, and platform growth patterns.",
    link: "https://github.com/Saramarianne18/netflix-analytics-project",
    highlights: [
      "Movies account for ~70% of Netflix's catalog",
      "SQL validation of content distribution by country, rating, and release year",
      "Geographic and temporal trend analysis with visual storytelling",
    ],
  },
  {
    num: "08",
    title: "Housing Intelligence Pipeline — California",
    tech: "Python • Pandas • Scikit-learn • NumPy • Folium",
    desc: "Feature engineering and price prediction pipeline for California housing data, including interactive geospatial visualization of housing prices across the state.",
    link: "https://github.com/Saramarianne18/Housing-Intelligence-Pipeline-California-Price-Prediction-Feature-Engineering",
    highlights: [
      "Feature engineering: rooms per household, population density, bedrooms per room",
      "Interactive Folium map showing price distribution across California",
      "Complete data pipeline from raw CSV to engineered prediction-ready dataset",
    ],
  },
  {
    num: "09",
    title: "Retail Revenue Analysis",
    tech: "Python • Pandas • Matplotlib • Seaborn • NumPy",
    desc: "Full end-to-end analytics project analyzing online retail data to uncover revenue trends, customer behavior, and product performance for CEO and CMO decision support.",
    link: "https://github.com/Saramarianne18/Retail-Revenue-Analysis",
    highlights: [
      "Monthly revenue trends, top products, and country-level performance analysis",
      "Feature engineering: YearMonth, DayOfWeek, Hour, IsWeekend, Revenue",
      "Outlier detection using 99th percentile rule with preservation of data integrity",
    ],
  },
  {
    num: "10",
    title: "Global Superstore Sales Intelligence",
    tech: "Excel • Pivot Tables • Pivot Charts • Slicers • Timeline",
    desc: "Interactive Excel dashboard for Global Superstore sales data enabling non-technical stakeholders to filter and analyze performance by region, category, and time.",
    link: "https://github.com/Saramarianne18/Global-Superstore-Sales-Intelligence",
    highlights: [
      "6 chart types connected to shared slicers and timeline for unified filtering",
      "SWOT analysis and insight matrix derived from data patterns",
      "Identified Technology as highest-margin category and Central as top region",
    ],
  },
  {
    num: "11",
    title: "Global E-Commerce Sales Dashboard",
    tech: "Power BI • Power Query • DAX • Data Modeling",
    desc: "Interactive Power BI dashboard transforming global e-commerce sales data into actionable insights on sales performance, regional trends, and customer payment preferences.",
    link: "https://github.com/Saramarianne18/Global-E-Commerce-Sales-Customer-Data-Analysis",
    highlights: [
      "Data cleaning and transformation pipeline using Power Query",
      "DAX measures for calculated KPIs and dynamic filtering",
      "Comprehensive PDF documentation of the dashboard design and insights",
    ],
  },
  {
    num: "12",
    title: "Customer Segmentation — Report & Data Storytelling",
    tech: "Microsoft Word • Python • Pandas • Matplotlib • Scikit-learn",
    desc: "Transformed customer segmentation analysis findings into a professional executive report and presentation using data storytelling techniques for business stakeholders.",
    link: "https://github.com/Saramarianne18/Customer-Segmentation-Analysis-Report-Generation-Data-Storytelling",
    highlights: [
      "Executive-level business report with clear narrative and recommendations",
      "Identified high-income customers driving significant total sales",
      "Marketing strategy recommendations backed by segmentation insights",
    ],
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Projects</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
            Analytics projects that solve real business problems.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Built using Python, Excel, SQL, Power BI and machine learning techniques to uncover insights, improve decision-making and solve real business challenges.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.76, 0, 0.24, 1] }}
              className="group rounded-2xl border border-border bg-card/50 p-7 hover:border-primary/30 hover:bg-card/80 transition-all duration-500 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono text-primary tracking-wider">Featured Project {p.num}</span>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
              <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="text-xs font-mono text-primary/70 mt-2">{p.tech}</p>
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed flex-1">{p.desc}</p>
              <ul className="mt-5 space-y-2 pt-5 border-t border-border">
                {p.highlights.map((h, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}