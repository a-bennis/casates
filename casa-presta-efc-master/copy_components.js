const fs = require('fs');

const prospectionPath = 'c:/Users/BACKUP/OneDrive - ALEXSYS SOLUTIONS/Projets/efc-figma-mcp/src/app/prospection/nouvelle/page.jsx';
const devisePath = 'c:/Users/BACKUP/OneDrive - ALEXSYS SOLUTIONS/Projets/efc-figma-mcp/src/app/demandes-de-devis/nouvelle/page.jsx';

const prospectionContent = fs.readFileSync(prospectionPath, 'utf8');
const deviseContent = fs.readFileSync(devisePath, 'utf8');

const regexSplit = /(^\/\* ─── Data: Grille Tarifaire EFC ─── \*\/)/m;
const regexEndProps = /(^export default function NouvelleProspectionPage)/m;
const regexEndDevis = /(^export default function NouvelleDemandePage)/m;

const matchStartProps = prospectionContent.match(regexSplit);
const matchEndProps = prospectionContent.match(regexEndProps);

const extractedBlock = prospectionContent.substring(matchStartProps.index, matchEndProps.index);

const matchStartDevis = deviseContent.match(regexSplit);
const matchEndDevis = deviseContent.match(regexEndDevis);

const newDevisContent = deviseContent.substring(0, matchStartDevis.index) + extractedBlock + deviseContent.substring(matchEndDevis.index);

// Also update LIGNE_INITIAL_STATE in NouvelleDemandePage
const oldLigneState = /const \[lignes, setLignes\] = useState\(\[\{.*?\}\]\);/g;
const newLigneStateRegex = /const LIGNE_INITIAL_STATE = \{.*?\};/;
const ligneStateMatch = prospectionContent.match(newLigneStateRegex);

let finalDevisContent = newDevisContent;
if (ligneStateMatch) {
  finalDevisContent = finalDevisContent.replace(
    /const \[lignes, setLignes\] = useState\(\[.*?\]\);/s,
    `const LIGNE_INITIAL_STATE = ${ligneStateMatch[0].replace('const LIGNE_INITIAL_STATE = ', '')}\n  const [lignes, setLignes] = useState([LIGNE_INITIAL_STATE]);`
  );

  finalDevisContent = finalDevisContent.replace(
    /const addLigne = \(\) => setLignes\(prev => \[\.\.\.prev, \{ id: Date\.now\(\) \+ Math\.random\(\), .*? \}\]\);/,
    `const addLigne = () => setLignes(prev => [...prev, { ...LIGNE_INITIAL_STATE, id: Date.now() + Math.random() }]);`
  );
}

fs.writeFileSync(devisePath, finalDevisContent);
console.log('Done!');
