/*jshint unused: vars */
define(['angular', 'controllers/main', 'controllers/about', 'controllers/signin', 'controllers/signup', 'controllers/profile', 'controllers/reports', 'controllers/widgets', 'controllers/forgotpassword', 'controllers/createcampaign', 'controllers/createwidget', 'services/userservice', 'controllers/dashboard', 'directives/c360header', 'directives/c360leftnavigation', 'controllers/logout', 'controllers/campaigns', 'controllers/settings', 'controllers/changepassword', 'controllers/users', 'controllers/createuser', 'directives/userprofile', 'controllers/edituser', 'directives/userprofileedit', 'controllers/bannermanagement', 'controllers/updatewidget', 'controllers/createbannercontent', 'controllers/updatebannercontent', 'controllers/orderrevenue', 'controllers/customreports', 'services/reportservice', 'services/requestservice', 'controllers/usersession', 'controllers/productsummary', 'controllers/productdetail', 'directives/alert', 'services/alertservice', 'directives/daterange', 'directives/rendertable', 'controllers/userreport', 'controllers/searchterms', 'directives/reportsnavigation', 'controllers/sessionhistory', 'services/reportconstants', 'directives/bannerclause', 'directives/productdetail', 'directives/linegraph', 'directives/bargraph', 'directives/piechart', 'services/graphservice', 'controllers/test', 'directives/stackedareachart', 'directives/sunburst', 'directives/donutchart']/*deps*/, function (angular, MainCtrl, AboutCtrl, SigninCtrl, SignupCtrl, ProfileCtrl, ReportsCtrl, WidgetsCtrl, ForgotpasswordCtrl, CreateCampaignCtrl, CreateWidgetCtrl, UserServiceService, DashboardCtrl, C360HeaderDirective, C360LeftNavigationDirective, LogoutCtrl, CampaignsCtrl, SettingsCtrl, ChangepasswordCtrl, UsersCtrl, CreateUserCtrl, UserProfileDirective, EditUserCtrl, UserProfileEditDirective, BannerManagementCtrl, UpdateWidgetCtrl, CreateBannerContentCtrl, UpdateBannerContentCtrl, OrderRevenueCtrl, CustomReportsCtrl, ReportServiceService, RequestServiceService, UserSessionCtrl, ProductSummaryCtrl, ProductDetailCtrl, AlertDirective, AlertServiceService, DateRangeDirective, RenderTableDirective, UserReportCtrl, SearchTermsCtrl, ReportsNavigationDirective, SessionHistoryCtrl, ReportConstantsConstant, BannerClauseDirective, ProductDetailDirective, LineGraphDirective, BarGraphDirective, PieChartDirective, GraphServiceFactory, TestCtrl, StackedAreaChartDirective, SunBurstDirective, DonutChartDirective)/*invoke*/ {
  'use strict';

  /**
   * @ngdoc overview
   * @name c360App
   * @description
   * # c360App
   *
   * Main module of the application.
   */
  return angular
    .module('c360App', ['c360App.controllers.MainCtrl',
'c360App.controllers.AboutCtrl',
'c360App.controllers.SigninCtrl',
'c360App.controllers.SignupCtrl',
'c360App.controllers.ProfileCtrl',
'c360App.controllers.ReportsCtrl',
'c360App.controllers.WidgetsCtrl',
'c360App.controllers.ForgotpasswordCtrl',
'c360App.controllers.CreateCampaignCtrl',
'c360App.controllers.CreateWidgetCtrl',
'c360App.services.UserService',
'c360App.controllers.DashboardCtrl',
'c360App.directives.C360Header',
'c360App.directives.C360LeftNavigation',
'c360App.controllers.LogoutCtrl',
'c360App.controllers.CampaignsCtrl',
'c360App.controllers.SettingsCtrl',
'c360App.controllers.ChangepasswordCtrl',
'c360App.controllers.UsersCtrl',
'c360App.controllers.CreateUserCtrl',
'c360App.directives.UserProfile',
'c360App.controllers.EditUserCtrl',
'c360App.directives.UserProfileEdit',
'c360App.controllers.BannerManagementCtrl',
'c360App.controllers.UpdateWidgetCtrl',
'c360App.controllers.CreateBannerContentCtrl',
'c360App.controllers.UpdateBannerContentCtrl',
'c360App.controllers.OrderRevenueCtrl',
'c360App.controllers.CustomReportsCtrl',
'c360App.services.ReportService',
'c360App.services.RequestService',
'c360App.controllers.UserSessionCtrl',
'c360App.controllers.ProductSummaryCtrl',
'c360App.controllers.ProductDetailCtrl',
'c360App.directives.Alert',
'c360App.services.AlertService',
'c360App.directives.DateRange',
'c360App.directives.RenderTable',
'c360App.controllers.UserReportCtrl',
'c360App.controllers.SearchTermsCtrl',
'c360App.directives.ReportsNavigation',
'c360App.controllers.SessionHistoryCtrl',
'c360App.services.ReportConstants',
'c360App.directives.BannerClause',
'c360App.directives.ProductDetail',
'c360App.directives.LineGraph',
'c360App.directives.BarGraph',
'c360App.directives.PieChart',
'c360App.services.GraphService',
'c360App.controllers.TestCtrl',
'c360App.directives.StackedAreaChart',
'c360App.directives.SunBurst',
'c360App.directives.DonutChart',
/*angJSDeps*/
    'ngCookies',
    'ngResource',
    'ngSanitize',
    'ngRoute',
    'ngAnimate',
    'ngTouch'
  ])
    .config(function ($routeProvider) {
      $routeProvider
        /*.when('/', {
          templateUrl: 'views/main.html',
          controller: 'MainCtrl',
          controllerAs: 'main'
        })
        .when('/about', {
          templateUrl: 'views/about.html',
          controller: 'AboutCtrl',
          controllerAs: 'about'
        })*/
        .when('/signin', {
          templateUrl: 'views/signin.html',
          controller: 'SigninCtrl',
          controllerAs: 'signin'
        })
        .when('/signin/:redirectURL', {
          templateUrl: 'views/signin.html',
          controller: 'SigninCtrl',
          controllerAs: 'signin'
        })
        .when('/signup', {
          templateUrl: 'views/signup.html',
          controller: 'SignupCtrl',
          controllerAs: 'signup'
        })
        .when('/profile', {
          templateUrl: 'views/profile.html',
          controller: 'ProfileCtrl',
          controllerAs: 'profileCtrl'
        })
        .when('/reports', {
          templateUrl: 'views/reports.html',
          controller: 'ReportsCtrl',
          controllerAs: 'reportsCtrl',
          reloadOnSearch: false
        })
        .when('/widgets', {
          templateUrl: 'views/widgets.html',
          controller: 'WidgetsCtrl',
          controllerAs: 'widgetsCtrl'
        })
        .when('/forgotpassword', {
          templateUrl: 'views/forgotpassword.html',
          controller: 'ForgotpasswordCtrl',
          controllerAs: 'passwordCtrl'
        })
        .when('/campaign/create', {
          templateUrl: 'views/createcampaign.html',
          controller: 'CreateCampaignCtrl',
          controllerAs: 'createCampaign'
        })
        .when('/widget/create', {
          templateUrl: 'views/createwidget.html',
          controller: 'CreateWidgetCtrl',
          controllerAs: 'createWidget'
        })
        .when('/dashboard', {
          templateUrl: 'views/dashboard.html',
          controller: 'DashboardCtrl',
          controllerAs: 'dashboardCtrl'
        })
        .when('/logout', {
          templateUrl: 'views/logout.html',
          controller: 'LogoutCtrl',
          controllerAs: 'logout'
        })
        .when('/campaigns', {
          templateUrl: 'views/campaigns.html',
          controller: 'CampaignsCtrl',
          controllerAs: 'campaigns'
        })
        .when('/settings', {
          templateUrl: 'views/settings.html',
          controller: 'SettingsCtrl',
          controllerAs: 'settingsCtrl'
        })
        .when('/changepassword', {
          templateUrl: 'views/changepassword.html',
          controller: 'ChangepasswordCtrl',
          controllerAs: 'passwordCtrl'
        })
        .when('/users', {
          templateUrl: 'views/users.html',
          controller: 'UsersCtrl',
          controllerAs: 'usersCtrl'
        })
        .when('/users/create', {
          templateUrl: 'views/createuser.html',
          controller: 'CreateUserCtrl',
          controllerAs: 'createUser'
        })
        .when('/users/edit', {
          templateUrl: 'views/edituser.html',
          controller: 'EditUserCtrl',
          controllerAs: 'editUserCtrl'
        })
        .when('/users/edit/:id', {
          templateUrl: 'views/edituser.html',
          controller: 'EditUserCtrl',
          controllerAs: 'editUserCtrl'
        })
        .when('/bannermanagement', {
          templateUrl: 'views/bannermanagement.html',
          controller: 'BannerManagementCtrl',
          controllerAs: 'bannerManagement'
        })
        .when('/widgets/:mode', {
          templateUrl: 'views/updatewidget.html',
          controller: 'UpdateWidgetCtrl',
          controllerAs: 'updateWidgetCtrl'
        })
        .when('/widgets/:mode/:id', {
          templateUrl: 'views/updatewidget.html',
          controller: 'UpdateWidgetCtrl',
          controllerAs: 'updateWidgetCtrl'
        })
        .when('/bannermanagement/create', {
          templateUrl: 'views/createbannercontent.html',
          controller: 'CreateBannerContentCtrl',
          controllerAs: 'createBannerContentCtrl'
        })
        .when('/bannermanagement/update/:id', {
          templateUrl: 'views/updatebannercontent.html',
          controller: 'UpdateBannerContentCtrl',
          controllerAs: 'updateBannerContentCtrl'
        })
        .when('/reports/revenue', {
          templateUrl: 'views/orderrevenue.html',
          controller: 'OrderRevenueCtrl',
          controllerAs: 'orderRevenueCtrl'
        })
        .when('/reports/report/:id', {
          templateUrl: 'views/customreports.html',
          controller: 'CustomReportsCtrl',
          controllerAs: 'customReportsCtrl'
        })
        .when('/reports/sessionUsers', {
          templateUrl: 'views/usersession.html',
          controller: 'UserSessionCtrl',
          controllerAs: 'userSessionCtrl'
        })
        .when('/reports/productSummary', {
          templateUrl: 'views/productsummary.html',
          controller: 'ProductSummaryCtrl',
          controllerAs: 'productSummaryCtrl'
        })
        .when('/reports/productSummart/productDetail/:id', {
          templateUrl: 'views/productdetail.html',
          controller: 'ProductDetailCtrl',
          controllerAs: 'productDetail'
        })
        .when('/reports/users', {
          templateUrl: 'views/userreport.html',
          controller: 'UserReportCtrl',
          controllerAs: 'userReport'
        })
        .when('/reports/searchTerms', {
          templateUrl: 'views/searchterms.html',
          controller: 'SearchTermsCtrl',
          controllerAs: 'searchTermsCtrl'
        })
        .when('/reports/sessionHistory', {
          templateUrl: 'views/sessionhistory.html',
          controller: 'SessionHistoryCtrl',
          controllerAs: 'sessionHistoryCtrl'
        })
        .when('/test', {
          templateUrl: 'views/test.html',
          controller: 'TestCtrl',
          controllerAs: 'test'
        })
        .otherwise({
          redirectTo: '/signin'
        });
    });
});
