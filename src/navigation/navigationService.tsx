import {NavigationAction} from '@react-navigation/native';

let _navigator: {
  navigate: (arg0: any, arg1: any) => void;
  dispatch: (arg0: any) => void;
};

function setTopLevelNavigator(navigatorRef: {
  navigate: (arg0: any, arg1: any) => void;
  dispatch: (arg0: any) => void;
}) {
  _navigator = navigatorRef;
}

function navigate(routeName: any, params: any) {
  _navigator.navigate(routeName, params);
}

function goBack() {
  _navigator.dispatch(NavigationActions.back());
}

export default {
  navigate,
  setTopLevelNavigator,
  goBack,
};
