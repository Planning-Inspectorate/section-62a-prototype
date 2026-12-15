import { Router } from 'express';
import govukPrototypeKit from "govuk-prototype-kit";
import { applyAzureHostingFix } from "./azure-hosting-fix.js";

// import bo-routers
import createCaseRouter from './bo-routes/create-a-case/create-a-case.js';
import caseDetailsRouter from './bo-routes/archived/case-details.js';

// import edit case bo-routers
import editOverview from './bo-routes/edit-case/01-overview.js';
import editPreApplication from './bo-routes/edit-case/17-pre-application.js';
import editCaseNotes from './bo-routes/edit-case/18-case-notes.js';
import editCaseHistory from './bo-routes/edit-case/19-case-audit-log.js';

// import tab-view case bo-routers
import overviewTabRouter from './bo-routes/tab-view/01-overview.js';
import detailsTabRouter from './bo-routes/tab-view/02-details.js';
import updatesTabRouter from './bo-routes/tab-view/03-updates.js';
import contactsTabRouter from './bo-routes/tab-view/04-contacts.js';
import datesTabRouter from './bo-routes/tab-view/05-dates.js';
import representationsTabRouter from './bo-routes/tab-view/06-representations.js';
import caseTeamTabRouter from './bo-routes/tab-view/07-case-team.js';
import eventTabRouter from './bo-routes/tab-view/08-event.js';
import outcomeTabRouter from './bo-routes/tab-view/09-outcome.js';
import eiaTabRouter from './bo-routes/tab-view/10-eia.js';
import feeTabRouter from './bo-routes/tab-view/11-fee.js';
import pressNoticeTabRouter from './bo-routes/tab-view/12-press-notice.js';
import residentialTabRouter from './bo-routes/tab-view/13-residential.js';
import nonResidentialTabRouter from './bo-routes/tab-view/14-non-residential.js';
import vehicleParkingTabRouter from './bo-routes/tab-view/15-vehicle-parking.js';
import wasteTabRouter from './bo-routes/tab-view/16-waste.js';
import preApplicationTabRouter from './bo-routes/tab-view/17-pre-application.js';
import caseNotesTabRouter from './bo-routes/tab-view/18-case-notes.js';
import caseAuditLogRouter from './bo-routes/tab-view/19-case-audit-log.js';

// import manage representations bo-routers
import manageRepresentationsRouter from './bo-routes/manage-representations/manage-representations.js';
import addARepresentationRouter from './bo-routes/manage-representations/add-a-representation.js';
import reviewRepresentationRouter from './bo-routes/manage-representations/review-representation.js';
import editRepresentationRouter from './bo-routes/manage-representations/edit-representation.js';
import viewRepresentationRouter from './bo-routes/manage-representations/view-representation.js';
import withdrawReinstateRepresentationRouter from './bo-routes/manage-representations/withdraw-reinstate-representation.js';

// import manage documents bo-routers
import manageDocumentsRouter from './bo-routes/manage-documents/examples/main-folder.js';
import indexDocumentsRouter from './bo-routes/manage-documents/index.js';
import folderActionsRouter from './bo-routes/manage-documents/folder-actions.js';
import fileActionsRouter from './bo-routes/manage-documents/file-actions.js';

// import fo-routers
import applicationInformationRouter from './fo-routes/application-information.js';
import allApplicationsRouter from './fo-routes/all-applications.js';
import haveYourSayUrRouter from './fo-routes/have-your-say-ur.js';

// import helpers
import { 
  getCase, 
  addAuditLog, 
  validatePostcode, 
  validateDate, 
  validateDateTime, 
  validateNumber,
  validateEmail,
  validatePhone,
  validateOptionalEmail,
  validateOptionalPhone,
  validateOptionalSiteCoords,
  validateOptionalNumber,
  validateOptionalDate,
  updateCaseData,
  validateName,
  validateOptionalName,
  validateOptionalDecimalNumber,
  getRepresentation
} from './helpers.js';

// import folder helpers
import {
  generateInitialFolders,
} from './folder-helpers.js'

// run initialization fixes
applyAzureHostingFix();

const router = govukPrototypeKit.requests.setupRouter();

// express 4 middleware to ensure req.body is always defined, even if no body-parser middleware is used (express 5 fix)
router.use((req, res, next) => {
  if (!req.body) {
    req.body = {};
  }
  next();
});

// mount bo-routers
router.use('/', createCaseRouter);
router.use('/', caseDetailsRouter);

// mount edit case bo-routers
router.use('/', editOverview);
router.use('/', editPreApplication);
router.use('/', editCaseNotes);
router.use('/', editCaseHistory);

// mount tab-view bo-routes
router.use('/', overviewTabRouter);
router.use('/', detailsTabRouter);
router.use('/', updatesTabRouter);
router.use('/', contactsTabRouter);
router.use('/', datesTabRouter);
router.use('/', representationsTabRouter);
router.use('/', caseTeamTabRouter);
router.use('/', eventTabRouter);
router.use('/', outcomeTabRouter);
router.use('/', eiaTabRouter);
router.use('/', feeTabRouter);
router.use('/', pressNoticeTabRouter);
router.use('/', residentialTabRouter);
router.use('/', nonResidentialTabRouter);
router.use('/', vehicleParkingTabRouter);
router.use('/', wasteTabRouter);
router.use('/', preApplicationTabRouter);
router.use('/', caseNotesTabRouter);
router.use('/', caseAuditLogRouter);

// mount manage representations bo-routers
router.use('/', manageRepresentationsRouter);
router.use('/', addARepresentationRouter);
router.use('/', reviewRepresentationRouter);
router.use('/', editRepresentationRouter);
router.use('/', viewRepresentationRouter);
router.use('/', withdrawReinstateRepresentationRouter);

// mount manage documents bo-routers
router.use('/', manageDocumentsRouter);
router.use('/', indexDocumentsRouter);
router.use('/', folderActionsRouter);
router.use('/', fileActionsRouter);

// mount fo-routers
router.use('/', applicationInformationRouter);
router.use('/', allApplicationsRouter);
router.use('/', haveYourSayUrRouter);

// New routes below this




export default router;