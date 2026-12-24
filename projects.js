// Add a new object here to publish another case study. Use a unique id.
// Optional fields: image (path to a cover), repo (URL), report (PDF path), demo (URL).
const projects = [
 {
  id:'cardiac-risk', title:'Cardiovascular risk prediction', category:'Machine learning', tile:0,
  repo:'https://github.com/HridayChauhan/Cardiovascular-Disease-Prediction-and-Risk-Profiling',
  summary:'Two ways to study heart disease using 70,000 clinical records and a separate collection of cardiac MRI scans.',
  tags:['Python','PyTorch','XGBoost','SHAP'],
  sections:[
   ['Two questions','Our team investigated how well clinical records could predict cardiovascular disease and whether a 3D neural network could distinguish different cardiac conditions in MRI scans. We treated these as separate modelling tasks.'],
   ['My contribution','I built the cardiac MRI pipeline using the ACDC dataset. I resampled scans, normalised intensities and prepared 3D volumes for a PyTorch dataset. I designed and trained a 3D convolutional neural network and used early stopping to limit overfitting.'],
   ['Clinical model results','On the separate dataset of 70,000 patient records, our team compared six classifiers. XGBoost achieved a test ROC-AUC of 0.804. This score measures how well the model ranks positive cases above negative ones. It belongs to the clinical model, not the MRI classifier.']
  ],metrics:[['70,000','Clinical records'],['0.804','Test ROC-AUC'],['3D CNN','MRI model']]
 },
 {
  id:'employee-performance', title:'Employee performance dashboard', category:'Analytics', tile:2,
  summary:'An interactive SAS Viya dashboard for comparing sales, efficiency and individual contributions across regions.',
  tags:['SAS Viya','Excel','Data visualisation'],
  sections:[
   ['The question','How can a manager move from a regional sales total to the individual contributions behind it?'],
   ['Building the dashboard','I cleaned employee performance records and organised the dashboard around sales volume, efficiency and contribution. Heat maps highlighted differences across groups, while distribution charts showed how performance varied within each group.'],
   ['Using the dashboard','A manager could filter to a region or business unit and compare employee results with the rest of the group. Looking at sales alongside contribution helped show whether a high total reflected broad performance or a few large contributions.']
  ]
 },
 {
  id:'hiv-bioactivity', title:'HIV drug discovery with ML', category:'Machine learning', tile:1,
  summary:'Comparing regression models for molecular bioactivity across three targets using data from ChEMBL.',
  tags:['Python','RDKit','Scikit-learn','PaDEL'],
  sections:[
   ['Project scope','For my undergraduate capstone, our team explored the relationship between molecular properties and recorded bioactivity for three targets.'],
   ['My work','I worked with the team on cleaning the data, representing compounds with molecular descriptors and evaluating regression models. We compared Random Forest, Gradient Boosting, Ridge and Huber regression.'],
   ['Model comparison','Huber regression achieved an R² of 0.60 for KAT5. Random Forest achieved 0.60 for CCR5 and Ridge achieved 0.58 for protease. These figures describe the fit to the bioactivity data. The project did not establish clinical effectiveness.']
  ],metrics:[['0.60','KAT5 · R²'],['0.60','CCR5 · R²'],['0.58','Protease · R²']]
 },
 {
  id:'auction-house', title:'Auction house inventory', category:'Software', tile:3,
  repo:'https://github.com/HridayChauhan/Auction-House-Inventory-Management-System',
  summary:'A Java desktop application for managing auction lots, validating records and generating valuation reports.',
  tags:['Java 17','Swing','JUnit 5','Maven'],
  sections:[
   ['Inventory workflow','I built a desktop application for memorabilia, vinyl records, toys and sculptures. Users can add, edit, search and sort lots, then save the catalogue to CSV.'],
   ['Design choices','I separated the interface from the inventory logic and file handling. A shared item model kept common fields consistent while each category retained its own attributes. The application checks input and catches duplicate IDs before they affect reports.'],
   ['Verification','All 48 unit tests passed. The tests covered the business rules and data handling behind tasks such as editing records and calculating summary statistics for auction price estimates.']
  ],metrics:[['4','Item categories'],['48','Tests passed']]
 },
 {
  id:'insurance-claims', title:'Home insurance claims', category:'Analytics', tile:4,
  summary:'Fitting a Pareto model to 1,250 claims to see how extreme losses affect the average.',
  tags:['R','Statistics','Simulation'],
  sections:[
   ['The question','How much do unusually large claims affect a typical summary of home insurance losses? The sample mean was 1,398.01, while the median was 1,208.21.'],
   ['Modelling in R','I fitted a Pareto distribution by maximum likelihood. The estimated shape parameter was 3.5198, with a 95% confidence interval from 3.3247 to 3.7150. I simulated repeated samples to compare how the mean and the maximum varied.'],
   ['What stood out','The fitted mean of 1,396.85 was close to the observed mean. The simulated sample means had a standard deviation of 17.06, while the maxima had a standard deviation of 5,117.04. The largest claim varied far more from sample to sample.']
  ],metrics:[['1,250','Claims'],['1,398.01','Sample mean'],['1,396.85','Fitted mean']]
 },
 {
  id:'text-recognition', title:'Text recognition system', category:'Software', tile:5,
  summary:'An optical character recognition notebook that turns text in images into editable text.',
  tags:['Python','Google Colab','OCR'],
  sections:[
   ['Image to text','I built this project in 2022 to explore how optical character recognition turns an image into a string that someone can search, copy or edit.'],
   ['Notebook workflow','I used Python in Google Colab to load an image, run recognition and display the resulting text. The notebook made it easy to compare the output with the original image and inspect characters that needed correction.']
  ]
 }
]
