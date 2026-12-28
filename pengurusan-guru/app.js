(()=>{var mE=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _E=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},rb=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},yE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|o>>4,m=(o&15)<<2|l>>6,I=l&63;c||(I=64,a||(m=64)),n.push(t[h],t[d],t[m],t[I])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(_E(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):rb(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new KB;let m=i<<2|o>>4;if(n.push(m),l!==64){let I=o<<4&240|l>>2;if(n.push(I),d!==64){let g=l<<6&192|d;n.push(g)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},KB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},sb=function(r){let e=_E(r);return yE.encodeByteArray(e,!0)},zB=function(r){return sb(r).replace(/\./g,"")},Nc=function(r){try{return yE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ib=()=>WB().__FIREBASE_DEFAULTS__,ab=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},ob=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ub=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,CE=new Set;function qB(r){CE.has(r)||(CE.add(r),console.warn(`[@firebase/util] ${r}`))}function cb(r){if(typeof r!="string")return!1;let e=ub.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function lb(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(qB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!ob.test(t))qB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];cb(s)||(qB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var hb=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Nc(r[1]);return e?lb(JSON.parse(e)):void 0},kc=()=>{try{return mE()||ib()||ab()||hb()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},wE=r=>kc()?.emulatorHosts?.[r];var QB=()=>kc()?.config,YB=r=>kc()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ye(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function DE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ye())}function IE(){let r=kc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function TE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function bE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function vE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function AE(){let r=Ye();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function XB(){return!IE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ZB(){return!IE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Oc(){try{return typeof indexedDB=="object"}catch{return!1}}function SE(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bb="FirebaseError",jt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Bb,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Yn.prototype.create)}},Yn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?db(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new jt(s,o,n)}};function db(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function En(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(EE(i)&&EE(a)){if(!En(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function EE(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $i(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Ki(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ji(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PE(r,e){let t=new JB(r,e);return t.subscribe.bind(t)}var JB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");fb(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=$B),s.error===void 0&&(s.error=$B),s.complete===void 0&&(s.complete=$B);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function fb(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function $B(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PP=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ts(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function xc(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sn=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bs="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ed=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new qi;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(gb(e))try{this.getOrInitializeService({instanceIdentifier:bs})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=bs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=bs){return this.instances.has(e)}getOptions(e=bs){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:pb(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=bs){return this.component?this.component.multipleInstances?e:bs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function pb(r){return r===bs?void 0:r}function gb(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ed(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NE;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(NE||(NE={}));var kE;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(kE||(kE={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mb=[],ve;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(ve||(ve={}));var Cb={debug:ve.DEBUG,verbose:ve.VERBOSE,info:ve.INFO,warn:ve.WARN,error:ve.ERROR,silent:ve.SILENT},Eb=ve.INFO,_b={[ve.DEBUG]:"log",[ve.VERBOSE]:"log",[ve.INFO]:"info",[ve.WARN]:"warn",[ve.ERROR]:"error"},yb=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=_b[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Sr=class{constructor(e){this.name=e,this._logLevel=Eb,this._logHandler=yb,this._userLogHandler=null,mb.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ve))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Cb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ve.DEBUG,...e),this._logHandler(this,ve.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ve.VERBOSE,...e),this._logHandler(this,ve.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ve.INFO,...e),this._logHandler(this,ve.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ve.WARN,...e),this._logHandler(this,ve.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ve.ERROR,...e),this._logHandler(this,ve.ERROR,...e)}};var wb=(r,e)=>e.some(t=>r instanceof t),OE,xE;function Db(){return OE||(OE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ib(){return xE||(xE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var LE=new WeakMap,nd=new WeakMap,FE=new WeakMap,td=new WeakMap,sd=new WeakMap;function Tb(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Nn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&LE.set(t,r)}).catch(()=>{}),sd.set(e,r),e}function bb(r){if(nd.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});nd.set(r,e)}var rd={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return nd.get(r);if(e==="objectStoreNames")return r.objectStoreNames||FE.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Nn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function ME(r){rd=r(rd)}function vb(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Fc(this),e,...t);return FE.set(n,e.sort?e.sort():[e]),Nn(n)}:Ib().includes(r)?function(...e){return r.apply(Fc(this),e),Nn(LE.get(this))}:function(...e){return Nn(r.apply(Fc(this),e))}}function Ab(r){return typeof r=="function"?vb(r):(r instanceof IDBTransaction&&bb(r),wb(r,Db())?new Proxy(r,rd):r)}function Nn(r){if(r instanceof IDBRequest)return Tb(r);if(td.has(r))return td.get(r);let e=Ab(r);return e!==r&&(td.set(r,e),sd.set(e,r)),e}var Fc=r=>sd.get(r);function GE(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=Nn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(Nn(a.result),c.oldVersion,c.newVersion,Nn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var Sb=["get","getKey","getAll","getAllKeys","count"],Rb=["put","add","delete","clear"],id=new Map;function VE(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(id.get(e))return id.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=Rb.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Sb.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return id.set(e,i),i}ME(r=>({...r,get:(e,t,n)=>VE(e,t)||r.get(e,t,n),has:(e,t)=>!!VE(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var od=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Pb(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function Pb(r){return r.getComponent()?.type==="VERSION"}var ud="@firebase/app",UE="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kn=new Sr("@firebase/app"),Nb="@firebase/app-compat",kb="@firebase/analytics-compat",Ob="@firebase/analytics",xb="@firebase/app-check-compat",Lb="@firebase/app-check",Fb="@firebase/auth",Mb="@firebase/auth-compat",Vb="@firebase/crashlytics",Gb="@firebase/database",Ub="@firebase/data-connect",Hb="@firebase/database-compat",jb="@firebase/functions",qb="@firebase/functions-compat",$b="@firebase/installations",Kb="@firebase/installations-compat",Jb="@firebase/messaging",zb="@firebase/messaging-compat",Wb="@firebase/performance",Qb="@firebase/performance-compat",Yb="@firebase/remote-config",Xb="@firebase/remote-config-compat",Zb="@firebase/storage",e0="@firebase/storage-compat",t0="@firebase/firestore",n0="@firebase/ai",r0="@firebase/firestore-compat",s0="firebase",i0="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vc="[DEFAULT]",a0={[ud]:"fire-core",[Nb]:"fire-core-compat",[Ob]:"fire-analytics",[kb]:"fire-analytics-compat",[Lb]:"fire-app-check",[xb]:"fire-app-check-compat",[Fb]:"fire-auth",[Mb]:"fire-auth-compat",[Vb]:"fire-cls",[Gb]:"fire-rtdb",[Ub]:"fire-data-connect",[Hb]:"fire-rtdb-compat",[jb]:"fire-fn",[qb]:"fire-fn-compat",[$b]:"fire-iid",[Kb]:"fire-iid-compat",[Jb]:"fire-fcm",[zb]:"fire-fcm-compat",[Wb]:"fire-perf",[Qb]:"fire-perf-compat",[Yb]:"fire-rc",[Xb]:"fire-rc-compat",[Zb]:"fire-gcs",[e0]:"fire-gcs-compat",[t0]:"fire-fst",[r0]:"fire-fst-compat",[n0]:"fire-vertex","fire-js":"fire-js",[s0]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gc=new Map,o0=new Map,cd=new Map;function HE(r,e){try{r.container.addComponent(e)}catch(t){kn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Rr(r){let e=r.name;if(cd.has(e))return kn.debug(`There were multiple attempts to register component ${e}.`),!1;cd.set(e,r);for(let t of Gc.values())HE(t,r);for(let t of o0.values())HE(t,r);return!0}function zi(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function KE(r,e,t=Vc){zi(r,e).clearInstance(t)}function Qt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var u0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Xn=new Yn("app","Firebase",u0);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ld=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new sn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Xn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pr=i0;function fd(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Vc,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Xn.create("bad-app-name",{appName:String(s)});if(t||(t=QB()),!t)throw Xn.create("no-options");let i=Gc.get(s);if(i)if(En(t,i.options)){if(En(n,i.config))return i;throw Xn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Xn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new Lc(s);for(let c of cd.values())a.addComponent(c);let o=new ld(t,n,a);return Gc.set(s,o),o}function pd(r=Vc){let e=Gc.get(r);if(!e&&r===Vc&&QB())return fd();if(!e)throw Xn.create("no-app",{appName:r});return e}function _n(r,e,t){let n=a0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),kn.warn(a.join(" "));return}Rr(new sn(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var c0="firebase-heartbeat-database",l0=1,Ro="firebase-heartbeat-store",ad=null;function JE(){return ad||(ad=GE(c0,l0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Ro)}catch(t){console.warn(t)}}}}).catch(r=>{throw Xn.create("idb-open",{originalErrorMessage:r.message})})),ad}async function h0(r){try{let t=(await JE()).transaction(Ro),n=await t.objectStore(Ro).get(zE(r));return await t.done,n}catch(e){if(e instanceof jt)kn.warn(e.message);else{let t=Xn.create("idb-get",{originalErrorMessage:e?.message});kn.warn(t.message)}}}async function jE(r,e){try{let n=(await JE()).transaction(Ro,"readwrite");await n.objectStore(Ro).put(e,zE(r)),await n.done}catch(t){if(t instanceof jt)kn.warn(t.message);else{let n=Xn.create("idb-set",{originalErrorMessage:t?.message});kn.warn(n.message)}}}function zE(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var B0=1024,d0=30,hd=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Bd(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=qE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>d0){let s=p0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){kn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=qE(),{heartbeatsToSend:t,unsentEntries:n}=f0(this._heartbeatsCache.heartbeats),s=zB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return kn.warn(e),""}}};function qE(){return new Date().toISOString().substring(0,10)}function f0(r,e=B0){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),$E(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),$E(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var Bd=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Oc()?SE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await h0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return jE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return jE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function $E(r){return zB(JSON.stringify({version:2,heartbeats:r})).length}function p0(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g0(r){Rr(new sn("platform-logger",e=>new od(e),"PRIVATE")),Rr(new sn("heartbeat",e=>new hd(e),"PRIVATE")),_n(ud,UE,r),_n(ud,UE,"esm2020"),_n("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dd="firebase-js-sdk-policy",m0=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Mc,WE=!1;function QE(r){if(!m0.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function C0(){if(Mc===void 0){Mc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Mc=r.createPolicy(dd,{createScriptURL:QE})}catch{WE=!0}}return Mc}function YE(r,e){QE(e);let t=C0();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw WE&&kn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${dd}" Trusted Types policy. To fix this, add "${dd}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */g0("");var E0="firebase",_0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_n(E0,_0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function C_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var E_=C_,__=new Yn("auth","Firebase",C_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jc=new Sr("@firebase/auth");function ko(r,...e){Jc.logLevel<=ve.WARN&&Jc.warn(`Auth (${Pr}): ${r}`,...e)}function Hc(r,...e){Jc.logLevel<=ve.ERROR&&Jc.error(`Auth (${Pr}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yn(r,...e){throw Vd(r,...e)}function an(r,...e){return Vd(r,...e)}function Vo(r,e,t){let n={...E_(),[e]:t};return new Yn("auth","Firebase",n).create(e,{appName:r.name})}function vs(r){return Vo(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function y0(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&yn(r,"argument-error"),Vo(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Vd(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return __.create(r,...e)}function fe(r,e,...t){if(!r)throw Vd(e,...t)}function On(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Hc(e),new Error(e)}function As(r,e){r||On(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wd(){return typeof self<"u"&&self.location?.href||""}function w0(){return XE()==="http:"||XE()==="https:"}function XE(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(w0()||bE()||"connection"in navigator)?navigator.onLine:!0}function I0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ss=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,As(t>e,"Short delay should be less than long delay!"),this.isMobile=DE()||vE()}get(){return D0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gd(r,e){As(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;On("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;On("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;On("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var T0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var b0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],v0=new Ss(3e4,6e4),y_=new WeakMap;function A0(r){return r instanceof jt?y_.get(r):void 0}function pt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function Nt(r,e,t,n,s={}){return w_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=$i({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return TE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Ts(r.emulatorConfig.host)&&(l.credentials="include"),zc.fetch()(await D_(r,r.config.apiHost,t,o),l)})}async function w_(r,e,t){r._canInitEmulator=!1;let n={...T0,...e};try{let s=new Dd(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw No(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=No(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=No(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=No(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?Vo(r,d,l):an(r,d)}throw i.ok||y_.set(h,i.status),h}}catch(s){if(s instanceof jt)throw s;yn(r,"network-request-failed",{message:String(s)})}}async function xs(r,e,t,n,s={}){let i=await Nt(r,e,t,n,s);return"mfaPendingCredential"in i&&yn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function D_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?Gd(r.config,s):`${r.config.apiScheme}://${s}`;return b0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function S0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Dd=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(an(this.auth,"network-request-failed")),v0.get())})}};function No(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=an(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZE(r){return r!==void 0&&r.enterprise!==void 0}var Wc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return S0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function I_(r,e){return Nt(r,"GET","/v2/recaptchaConfig",pt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R0(r,e){return Nt(r,"POST","/v1/accounts:delete",e)}async function Qc(r,e){return Nt(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oo(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function T_(r,e=!1){let t=ze(r),n=await t.getIdToken(e),s=Ud(n);fe(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:Oo(gd(s.auth_time)),issuedAtTime:Oo(gd(s.iat)),expirationTime:Oo(gd(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function gd(r){return Number(r)*1e3}function Ud(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Hc("JWT malformed, contained fewer than 3 sections"),null;try{let s=Nc(t);return s?JSON.parse(s):(Hc("Failed to decode base64 JWT payload"),null)}catch(s){return Hc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function e_(r){let e=Ud(r);return fe(e,"internal-error"),fe(typeof e.exp<"u","internal-error"),fe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Go(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Hd(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Hd(r){return r instanceof jt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Id=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Hd(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=A0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Oo(this.lastLoginAt),this.creationTime=Oo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yc(r){let e=r.auth,t=await r.getIdToken(),n=await Go(r,Qc(e,{idToken:t}));fe(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?v_(s.providerUserInfo):[],a=P0(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Uo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function b_(r){let e=ze(r);await Yc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function P0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function v_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function N0(r,e){let t=await w_(r,{},async()=>{let n=$i({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await D_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&Ts(r.emulatorConfig.host)&&(c.credentials="include"),zc.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function k0(r,e){return Nt(r,"POST","/v2/accounts:revokeToken",pt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xo=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){fe(e.idToken,"internal-error"),fe(typeof e.idToken<"u","internal-error"),fe(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):e_(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){fe(e.length!==0,"internal-error");let t=e_(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(fe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await N0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(fe(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(fe(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(fe(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return On("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nr(r,e){fe(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Zn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Id(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Uo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Go(this,this.stsTokenManager.getToken(this.auth,e));if(fe(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){ko(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return T_(this,e)}reload(){return b_(this)}_assign(e){this!==e&&(fe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){fe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Yc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Qt(this.auth.app))return Promise.reject(vs(this.auth));let e=await this.getIdToken();return await Go(this,R0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:m,isAnonymous:I,providerData:g,stsTokenManager:N}=t;fe(d&&N,e,"internal-error");let O=xo.fromJSON(this.name,N);fe(typeof d=="string",e,"internal-error"),Nr(n,e.name),Nr(s,e.name),fe(typeof m=="boolean",e,"internal-error"),fe(typeof I=="boolean",e,"internal-error"),Nr(i,e.name),Nr(a,e.name),Nr(o,e.name),Nr(c,e.name),Nr(l,e.name),Nr(h,e.name);let J=new r({uid:d,auth:e,email:s,emailVerified:m,displayName:n,isAnonymous:I,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:O,createdAt:l,lastLoginAt:h});return g&&Array.isArray(g)&&(J.providerData=g.map(ne=>({...ne}))),c&&(J._redirectEventId=c),J}static async _fromIdTokenResponse(e,t,n=!1){let s=new xo;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Yc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];fe(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?v_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new xo;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Uo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var t_=new Map;function er(r){As(r instanceof Function,"Expected a class definition");let e=t_.get(r);return e?(As(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,t_.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Xc.type="NONE";var Td=Xc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jc(r,e,t){return`firebase:${r}:${e}:${t}`}var Lo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=jc(this.userKey,i.apiKey,a),this.fullPersistenceKey=jc("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Zn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Qc(this.auth,{idToken:e}).catch(()=>{});return t?Zn._fromGetAccountInfoResponse(this.auth,t,e):null}return Zn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(er(Td),e,n);let s=jc(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let g of t){let N=null;try{N=await g._get(s)}catch{o.add(g);continue}if(N)try{let O;if(typeof N=="string"){let J=await Qc(e,{idToken:N}).catch(()=>{});if(!J)break;O=await Zn._fromGetAccountInfoResponse(e,J,N)}else O=Zn._fromJSON(e,N);i=O,a=g;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:N,timedOut:O}=await g._probeAvailability();if(N)return g;O&&(o.add(g),c.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),h=l[0]||er(Td),d=null;a&&i&&(a!==h&&(d=i),h=a);let m=c.has(h)?i:null,I=l.filter(g=>g._shouldAllowMigration);return!h._shouldAllowMigration||!I.length&&!c.has(h)?new r(h,e,n,m):(c.has(h)||(h=I[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async g=>{if(g!==h&&!o.has(g))try{await g._remove(s)}catch{}})),new r(h,e,n,m))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function n_(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(P_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(A_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(k_(e))return"Blackberry";if(O_(e))return"Webos";if(S_(e))return"Safari";if((e.includes("chrome/")||R_(e))&&!e.includes("edge/"))return"Chrome";if(N_(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function A_(r=Ye()){return/firefox\//i.test(r)}function S_(r=Ye()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function R_(r=Ye()){return/crios\//i.test(r)}function P_(r=Ye()){return/iemobile/i.test(r)}function N_(r=Ye()){return/android/i.test(r)}function k_(r=Ye()){return/blackberry/i.test(r)}function O_(r=Ye()){return/webos/i.test(r)}function jd(r=Ye()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function O0(r=Ye()){return jd(r)&&!!window.navigator?.standalone}function x0(){return AE()&&document.documentMode===10}function x_(r=Ye()){return jd(r)||N_(r)||O_(r)||k_(r)||/windows phone/i.test(r)||P_(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function L_(r,e=[]){let t;switch(r){case"Browser":t=n_(Ye());break;case"Worker":t=`${n_(Ye())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Pr}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function L0(r,e={}){return Nt(r,"GET","/v2/passwordPolicy",pt(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F0=6,vd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??F0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ad=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Zc(this),this.idTokenSubscription=new Zc(this),this.beforeStateQueue=new bd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=__,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=er(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Lo.create(this,e)}catch(n){ko(`Failed to initialize persistence: ${n}`),this.persistenceManager=await Lo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){ko(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&fe(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Qc(this,{idToken:e}),n=await Zn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Qt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return fe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Yc(e)}catch(i){if(Hd(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=I0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Qt(this.app))return Promise.reject(vs(this));let t=e?ze(e):null;return t&&fe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&fe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Qt(this.app)?Promise.reject(vs(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Qt(this.app)?Promise.reject(vs(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(er(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await L0(this),t=new vd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Yn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await k0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&er(e)||this._popupRedirectResolver;fe(t,this,"argument-error"),this.redirectPersistenceManager=await Lo.create(this,[er(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=Vo(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&fe(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(fe(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=Vo(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return fe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=L_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Qt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ko(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Ls(r){return ze(r)}var Zc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=PE(t=>this.observer=t)}get next(){return fe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function M0(r){gl=r}function F_(r){return gl.loadJS(r)}function V0(){return gl.recaptchaEnterpriseScript}function G0(){return gl.gapiScript}function M_(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sd=class{constructor(){this.enterprise=new Rd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Rd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U0="recaptcha-enterprise",Fo="NO_RECAPTCHA",r_="onFirebaseAuthREInstanceReady",Ho=class r{constructor(e){this.type=U0,this.auth=Ls(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{I_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Wc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;ZE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Fo)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Sd().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&ZE(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=V0();c.length!==0&&(c+=o+`&onload=${r_}`),r.scriptInjectionDeferred=new qi,window[r_]=()=>{r.scriptInjectionDeferred?.resolve()},F_(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Ho.scriptInjectionDeferred=null;async function Po(r,e,t,n=!1,s=!1){let i=new Ho(r),a;if(s)a=Fo;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Mo(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Po(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Po(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Po(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Po(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Po(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function H0(r){let e=Ls(r),t=await I_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Wc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Ho(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function V_(r,e){let t=zi(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(En(i,e??{}))return s;yn(s,"already-initialized")}return t.initialize({options:e})}function j0(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(er);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function G_(r,e,t){let n=Ls(r);fe(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=U_(e),{host:a,port:o}=q0(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){fe(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),fe(En(l,n.config.emulator)&&En(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,Ts(a)?xc(`${i}//${a}${c}`):s||$0()}function U_(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function q0(r){let e=U_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:s_(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:s_(a)}}}function s_(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function $0(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rs=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return On("not implemented")}_getIdTokenResponse(e){return On("not implemented")}_linkToIdToken(e,t){return On("not implemented")}_getReauthenticationResolver(e){return On("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function K0(r,e){return Nt(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function J0(r,e){return xs(r,"POST","/v1/accounts:signInWithPassword",pt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z0(r,e){return xs(r,"POST","/v1/accounts:signInWithEmailLink",pt(r,e))}async function W0(r,e){return xs(r,"POST","/v1/accounts:signInWithEmailLink",pt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jo=class r extends Rs{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mo(e,t,"signInWithPassword",J0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return z0(e,{email:this._email,oobCode:this._password});default:yn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mo(e,n,"signUpPassword",K0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return W0(e,{idToken:t,email:this._email,oobCode:this._password});default:yn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wi(r,e){return xs(r,"POST","/v1/accounts:signInWithIdp",pt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Q0="http://localhost",Ps=class r extends Rs{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):yn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Wi(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Wi(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Wi(e,t)}buildRequest(){let e={requestUri:Q0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=$i(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function i_(r,e){return Nt(r,"POST","/v1/accounts:sendVerificationCode",pt(r,e))}async function Y0(r,e){return xs(r,"POST","/v1/accounts:signInWithPhoneNumber",pt(r,e))}async function X0(r,e){let t=await xs(r,"POST","/v1/accounts:signInWithPhoneNumber",pt(r,e));if(t.temporaryProof)throw No(r,"account-exists-with-different-credential",t);return t}var Z0={USER_NOT_FOUND:"user-not-found"};async function ev(r,e){let t={...e,operation:"REAUTH"};return xs(r,"POST","/v1/accounts:signInWithPhoneNumber",pt(r,t),Z0)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qo=class r extends Rs{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Y0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return X0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return ev(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tv(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function nv(r){let e=Ki(Ji(r)).link,t=e?Ki(Ji(e)).deep_link_id:null,n=Ki(Ji(r)).deep_link_id;return(n?Ki(Ji(n)).link:null)||n||t||e||r}var el=class r{constructor(e){let t=Ki(Ji(e)),n=t.apiKey??null,s=t.oobCode??null,i=tv(t.mode??null);fe(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=nv(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return jo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=el.parseLink(t);return fe(n,"argument-error"),jo._fromEmailAndCode(e,n.code,n.tenantId)}};Yi.PROVIDER_ID="password";Yi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Yi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $o=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ns=class extends $o{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ko=class r extends Ns{constructor(){super("facebook.com")}static credential(e){return Ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ko.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ko.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ks=class r extends Ns{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};ks.GOOGLE_SIGN_IN_METHOD="google.com";ks.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jo=class r extends Ns{constructor(){super("github.com")}static credential(e){return Ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Jo.GITHUB_SIGN_IN_METHOD="github.com";Jo.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zo=class r extends Ns{constructor(){super("twitter.com")}static credential(e,t){return Ps._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};zo.TWITTER_SIGN_IN_METHOD="twitter.com";zo.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wo=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await Zn._fromIdTokenResponse(e,n,s),a=a_(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=a_(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function a_(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pd=class r extends jt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function H_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Pd._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rv(r,e,t=!1){let n=await Go(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Wo._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sv(r,e,t=!1){let{auth:n}=r;if(Qt(n.app))return Promise.reject(vs(n));let s="reauthenticate";try{let i=await Go(r,H_(n,s,e,r),t);fe(i.idToken,n,"internal-error");let a=Ud(i.idToken);fe(a,n,"internal-error");let{sub:o}=a;return fe(r.uid===o,n,"user-mismatch"),Wo._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&yn(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iv(r,e,t=!1){if(Qt(r.app))return Promise.reject(vs(r));let n="signIn",s=await H_(r,n,e),i=await Wo._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j_(r,e,t,n){return ze(r).onIdTokenChanged(e,t,n)}function q_(r,e,t){return ze(r).beforeAuthStateChanged(e,t)}function qd(r,e,t,n){return ze(r).onAuthStateChanged(e,t,n)}function $d(r){return ze(r).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function o_(r,e){return Nt(r,"POST","/v2/accounts/mfaEnrollment:start",pt(r,e))}function av(r,e){return Nt(r,"POST","/v2/accounts/mfaEnrollment:finalize",pt(r,e))}function ov(r,e){return Nt(r,"POST","/v2/accounts/mfaEnrollment:start",pt(r,e))}function uv(r,e){return Nt(r,"POST","/v2/accounts/mfaEnrollment:finalize",pt(r,e))}var tl="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nl=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(tl,"1"),this.storage.removeItem(tl),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cv=1e3,lv=10,rl=class extends nl{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=x_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);x0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,lv):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},cv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};rl.type="LOCAL";var $_=rl;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hv=1e3;function md(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Cd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Nd=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Cd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:md(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Cd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=Cd(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(m=>m.name===n);h&&t(h.value),l.deleted.find(m=>m.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=md(n),i=setInterval(()=>{let o=md(n);o!==s&&(t(o),s=o)},hv),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Nd.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sl=class extends nl{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};sl.type="SESSION";var Kd=sl;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bv(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var il=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await Bv(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};il.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jd(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kd=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=Jd("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let m=d;if(m.data.eventId===l)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(m.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xn(){return window}function dv(r){xn().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K_(){return typeof xn().WorkerGlobalScope<"u"&&typeof xn().importScripts=="function"}async function fv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function pv(){return navigator?.serviceWorker?.controller||null}function gv(){return K_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J_="firebaseLocalStorageDb",mv=1,Xi="firebaseLocalStorage",al="fbase_key",u_="firebase:auth:idb",Cv=800,Ev=3,c_=800,Xo=2500,Qi="DB_TIMEOUT",Os=class{constructor(e){this.request=e}toPromise(e=Xo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Qi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function ml(r,e){return r.transaction([Xi],e?"readwrite":"readonly").objectStore(Xi)}function _v(){let r=indexedDB.deleteDatabase(J_);return new Os(r).toPromise()}function z_(){let r=indexedDB.open(J_,mv);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(Qi)))},Xo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(Xi,{keyPath:al})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Xi))n=!0,e(i);else{i.close();try{await _v();let a=await z_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function yv(r,e,t,n=Xo){let s=ml(r,!0).put({[al]:e,value:t});return new Os(s).toPromise(n)}async function wv(r,e){let t=ml(r,!1).get(e),n=await new Os(t).toPromise();return n===void 0?null:n.value}function Dv(r,e,t=Xo){let n=ml(r,!0).delete(e);return new Os(n).toPromise(t)}function Iv(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function l_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Ed(r,e,t,n=Xo){let s=r.transaction([Xi],"readwrite"),i=s.objectStore(Xi);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(Qi))}},n),m=g=>{c||(c=!0,clearTimeout(d),a(g))},I=g=>{c||(c=!0,clearTimeout(d),o(g))};try{s.addEventListener("complete",()=>{l&&m(h)}),s.addEventListener("error",()=>I(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>I(Iv(s)));let g=i.get(e);g.addEventListener("error",()=>I(g.error)),g.addEventListener("success",()=>{if(!c)try{let N=g.result,O=N?.value??null,{request:J,changed:ne}=t(i,N);if(!J){h={changed:!1,skipped:!0,existingValue:O},l=!0;return}h={changed:ne,skipped:!1,existingValue:O},J.addEventListener("error",()=>I(J.error)),J.addEventListener("success",()=>{l=!0})}catch(N){try{s.abort()}catch{}I(N)}})}catch(g){I(g)}})}var ol=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=z_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===Qi||!t()||n++>Ev)throw a}}}async initializeServiceWorkerMessaging(){return K_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=il._getInstance(gv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await fv(),!this.activeServiceWorker)return;this.sender=new kd(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||pv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await yv(e,tl,"1",c_),await Dv(e,tl,c_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Qi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Ed(i,e,(a,o)=>({changed:l_(o,t),request:a.put({[al]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>Ed(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:l_(c,t),request:o.put({[al]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>wv(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Qi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>Ed(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=ml(i,!1).getAll();return new Os(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&ko(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(u_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(u_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},Cv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};ol.type="LOCAL";var W_=ol;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h_(r,e){return Nt(r,"POST","/v2/accounts/mfaSignIn:start",pt(r,e))}function Tv(r,e){return Nt(r,"POST","/v2/accounts/mfaSignIn:finalize",pt(r,e))}function bv(r,e){return Nt(r,"POST","/v2/accounts/mfaSignIn:finalize",pt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rN=M_("rcb"),sN=new Ss(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qc="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vv(r,e,t){if(!r._getRecaptchaConfig())try{await H0(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){fe(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Mo(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Fo){fe(t?.type===qc,l,"argument-error");let d=await _d(l,h,t);return o_(l,d)}return o_(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{fe(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;fe(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Mo(r,a,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===Fo){fe(t?.type===qc,h,"argument-error");let m=await _d(h,d,t);return h_(h,m)}return h_(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Mo(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Fo){fe(t?.type===qc,c,"argument-error");let h=await _d(c,l,t);return i_(c,h)}return i_(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function _d(r,e,t){fe(t.type===qc,r,"argument-error");let n=await t.verify();fe(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qo=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Ls(e)}verifyPhoneNumber(e,t){return vv(this.auth,e,ze(t))}static credential(e,t){return qo._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?qo._fromTokenResponse(t,n):null}};Qo.PROVIDER_ID="phone";Qo.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q_(r,e){return e?er(e):(fe(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yo=class extends Rs{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Wi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Wi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Wi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Av(r){return iv(r.auth,new Yo(r),r.bypassAuthState)}function Sv(r){let{auth:e,user:t}=r;return fe(t,e,"internal-error"),sv(t,new Yo(r),r.bypassAuthState)}async function Rv(r){let{auth:e,user:t}=r;return fe(t,e,"internal-error"),rv(t,new Yo(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ul=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Av;case"linkViaPopup":case"linkViaRedirect":return Rv;case"reauthViaPopup":case"reauthViaRedirect":return Sv;default:yn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pv=new Ss(2e3,1e4);async function zd(r,e,t){if(Qt(r.app))return Promise.reject(an(r,"operation-not-supported-in-this-environment"));let n=Ls(r);y0(r,e,$o);let s=Q_(n,t);return new cl(n,"signInViaPopup",e,s).executeNotNull()}var cl=class r extends ul{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return fe(e,this.auth,"internal-error"),e}async onExecution(){As(this.filter.length===1,"Popup operations only handle one event");let e=Jd();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(an(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(an(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(an(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Pv.get())}};e()}};cl.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nv="pendingRedirect",$c=new Map,Od=class extends ul{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=$c.get(this.auth._key());if(!e){try{let n=await kv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}$c.set(this.auth._key(),e)}return this.bypassAuthState||$c.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function kv(r,e){let t=Lv(e),n=xv(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function Ov(r,e){$c.set(r._key(),e)}function xv(r){return er(r._redirectPersistence)}function Lv(r){return jc(Nv,r.config.apiKey,r.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fv(r,e,t=!1){if(Qt(r.app))return Promise.reject(vs(r));let n=Ls(r),s=Q_(n,e),a=await new Od(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mv=600*1e3,xd=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Vv(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Y_(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(an(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Mv&&this.cachedEventUids.clear(),this.cachedEventUids.has(B_(e))}saveEventToCache(e){this.cachedEventUids.add(B_(e)),this.lastProcessedEventTime=Date.now()}};function B_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function Y_({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function Vv(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Y_(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gv(r,e={}){return Nt(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Hv=/^https?/;async function jv(r){if(r.config.emulator)return;let{authorizedDomains:e}=await Gv(r);for(let t of e)try{if(qv(t))return}catch{}yn(r,"unauthorized-domain")}function qv(r){let e=wd(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!Hv.test(t))return!1;if(Uv.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $v=new Ss(3e4,6e4);function d_(){let r=xn().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function Kv(r){return new Promise((e,t)=>{function n(){d_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{d_(),t(an(r,"network-request-failed"))},timeout:$v.get()})}if(xn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(xn().gapi?.load)n();else{let s=M_("iframefcb");return xn()[s]=()=>{gapi.load?n():t(an(r,"network-request-failed"))},F_(`${G0()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw Kc=null,e})}var Kc=null;function Jv(r){return Kc=Kc||Kv(r),Kc}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zv=new Ss(5e3,15e3),Wv="__/auth/iframe",Qv="emulator/auth/iframe",Yv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Xv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Zv(r){let e=r.config;fe(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?Gd(e,Qv):`https://${r.config.authDomain}/${Wv}`,n={apiKey:e.apiKey,appName:r.name,v:Pr},s=Xv.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${$i(n).slice(1)}`}async function eA(r){let e=await Jv(r),t=xn().gapi;return fe(t,r,"internal-error"),e.open({where:document.body,url:Zv(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Yv,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=an(r,"network-request-failed"),o=xn().setTimeout(()=>{i(a)},zv.get());function c(){xn().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tA={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},nA=500,rA=600,sA="_blank",iA="http://localhost",ll=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function aA(r,e,t,n=nA,s=rA){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...tA,width:n.toString(),height:s.toString(),top:i,left:a},l=Ye().toLowerCase();t&&(o=R_(l)?sA:t),A_(l)&&(e=e||iA,c.scrollbars="yes");let h=Object.entries(c).reduce((m,[I,g])=>`${m}${I}=${g},`,"");if(O0(l)&&o!=="_self")return oA(e||"",o),new ll(null);let d=window.open(e||"",o,h);fe(d,r,"popup-blocked");try{d.focus()}catch{}return new ll(d)}function oA(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uA="__/auth/handler",cA="emulator/auth/handler",lA=encodeURIComponent("fac");async function f_(r,e,t,n,s,i){fe(r.config.authDomain,r,"auth-domain-config-required"),fe(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Pr,eventId:s};if(e instanceof $o){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",RE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))a[h]=d}if(e instanceof Ns){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${lA}=${encodeURIComponent(c)}`:"";return`${hA(r)}?${$i(o).slice(1)}${l}`}function hA({config:r}){return r.emulator?Gd(r,cA):`https://${r.authDomain}/${uA}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yd="webStorageSupport",Ld=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Kd,this._completeRedirectFn=Fv,this._overrideRedirectResult=Ov}async _openPopup(e,t,n,s){As(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await f_(e,t,n,wd(),s);return aA(e,i,Jd())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await f_(e,t,n,wd(),s);return dv(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(As(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await eA(e),n=new xd(e);return t.register("authEvent",s=>(fe(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(yd,{type:yd},s=>{let i=s?.[0]?.[yd];i!==void 0&&t(!!i),yn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=jv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return x_()||S_()||jd()}},X_=Ld,hl=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return On("unexpected MultiFactorSessionType")}}},Fd=class r extends hl{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return av(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Tv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Bl=class{constructor(){}static assertion(e){return Fd._fromCredential(e)}};Bl.FACTOR_ID="phone";var dl=class{static assertionForEnrollment(e,t){return fl._fromSecret(e,t)}static assertionForSignIn(e,t){return fl._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;fe(typeof t.user?.auth<"u","internal-error");let n=await ov(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return pl._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};dl.FACTOR_ID="totp";var fl=class r extends hl{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return fe(typeof this.secret<"u",e,"argument-error"),uv(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){fe(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return bv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},pl=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Uc(e)||Uc(t))&&(n=!0),n&&(Uc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Uc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Uc(r){return typeof r>"u"||r?.length===0}var p_="@firebase/auth",g_="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Md=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){fe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BA(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function dA(r){Rr(new sn("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;fe(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:L_(r)},l=new Ad(n,s,i,c);return j0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Rr(new sn("auth-internal",e=>{let t=Ls(e.getProvider("auth").getImmediate());return(n=>new Md(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),_n(p_,g_,BA(r)),_n(p_,g_,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fA(){return document.getElementsByTagName("head")?.[0]??document}function pA(r){return new Promise((e,t)=>{let n=document.createElement("script");try{YE(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=an("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",fA().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gA=300,mA=YB("authIdTokenMaxAge")||gA,m_=null,CA=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>mA)return;let s=t?.token;m_!==s&&(m_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Wd(r=pd()){let e=zi(r,"auth");if(e.isInitialized())return e.getImmediate();let t=V_(r,{popupRedirectResolver:X_,persistence:[W_,$_,Kd]}),n=YB("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=CA(i.toString());q_(t,a,()=>a(t.currentUser)),j_(t,o=>a(o))}}let s=wE("auth");return s&&G_(t,`http://${s}`),t}M0({loadJS:pA,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});dA("Browser");var Z_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},ey={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var tr,Qd;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(R,v){function A(){}A.prototype=v.prototype,R.F=v.prototype,R.prototype=new A,R.prototype.constructor=R,R.D=function(x,S,L){for(var T=Array(arguments.length-2),Ue=2;Ue<arguments.length;Ue++)T[Ue-2]=arguments[Ue];return v.prototype[S].apply(x,T)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(R,v,A){A||(A=0);let x=Array(16);if(typeof v=="string")for(var S=0;S<16;++S)x[S]=v.charCodeAt(A++)|v.charCodeAt(A++)<<8|v.charCodeAt(A++)<<16|v.charCodeAt(A++)<<24;else for(S=0;S<16;++S)x[S]=v[A++]|v[A++]<<8|v[A++]<<16|v[A++]<<24;v=R.g[0],A=R.g[1],S=R.g[2];let L=R.g[3],T;T=v+(L^A&(S^L))+x[0]+3614090360&4294967295,v=A+(T<<7&4294967295|T>>>25),T=L+(S^v&(A^S))+x[1]+3905402710&4294967295,L=v+(T<<12&4294967295|T>>>20),T=S+(A^L&(v^A))+x[2]+606105819&4294967295,S=L+(T<<17&4294967295|T>>>15),T=A+(v^S&(L^v))+x[3]+3250441966&4294967295,A=S+(T<<22&4294967295|T>>>10),T=v+(L^A&(S^L))+x[4]+4118548399&4294967295,v=A+(T<<7&4294967295|T>>>25),T=L+(S^v&(A^S))+x[5]+1200080426&4294967295,L=v+(T<<12&4294967295|T>>>20),T=S+(A^L&(v^A))+x[6]+2821735955&4294967295,S=L+(T<<17&4294967295|T>>>15),T=A+(v^S&(L^v))+x[7]+4249261313&4294967295,A=S+(T<<22&4294967295|T>>>10),T=v+(L^A&(S^L))+x[8]+1770035416&4294967295,v=A+(T<<7&4294967295|T>>>25),T=L+(S^v&(A^S))+x[9]+2336552879&4294967295,L=v+(T<<12&4294967295|T>>>20),T=S+(A^L&(v^A))+x[10]+4294925233&4294967295,S=L+(T<<17&4294967295|T>>>15),T=A+(v^S&(L^v))+x[11]+2304563134&4294967295,A=S+(T<<22&4294967295|T>>>10),T=v+(L^A&(S^L))+x[12]+1804603682&4294967295,v=A+(T<<7&4294967295|T>>>25),T=L+(S^v&(A^S))+x[13]+4254626195&4294967295,L=v+(T<<12&4294967295|T>>>20),T=S+(A^L&(v^A))+x[14]+2792965006&4294967295,S=L+(T<<17&4294967295|T>>>15),T=A+(v^S&(L^v))+x[15]+1236535329&4294967295,A=S+(T<<22&4294967295|T>>>10),T=v+(S^L&(A^S))+x[1]+4129170786&4294967295,v=A+(T<<5&4294967295|T>>>27),T=L+(A^S&(v^A))+x[6]+3225465664&4294967295,L=v+(T<<9&4294967295|T>>>23),T=S+(v^A&(L^v))+x[11]+643717713&4294967295,S=L+(T<<14&4294967295|T>>>18),T=A+(L^v&(S^L))+x[0]+3921069994&4294967295,A=S+(T<<20&4294967295|T>>>12),T=v+(S^L&(A^S))+x[5]+3593408605&4294967295,v=A+(T<<5&4294967295|T>>>27),T=L+(A^S&(v^A))+x[10]+38016083&4294967295,L=v+(T<<9&4294967295|T>>>23),T=S+(v^A&(L^v))+x[15]+3634488961&4294967295,S=L+(T<<14&4294967295|T>>>18),T=A+(L^v&(S^L))+x[4]+3889429448&4294967295,A=S+(T<<20&4294967295|T>>>12),T=v+(S^L&(A^S))+x[9]+568446438&4294967295,v=A+(T<<5&4294967295|T>>>27),T=L+(A^S&(v^A))+x[14]+3275163606&4294967295,L=v+(T<<9&4294967295|T>>>23),T=S+(v^A&(L^v))+x[3]+4107603335&4294967295,S=L+(T<<14&4294967295|T>>>18),T=A+(L^v&(S^L))+x[8]+1163531501&4294967295,A=S+(T<<20&4294967295|T>>>12),T=v+(S^L&(A^S))+x[13]+2850285829&4294967295,v=A+(T<<5&4294967295|T>>>27),T=L+(A^S&(v^A))+x[2]+4243563512&4294967295,L=v+(T<<9&4294967295|T>>>23),T=S+(v^A&(L^v))+x[7]+1735328473&4294967295,S=L+(T<<14&4294967295|T>>>18),T=A+(L^v&(S^L))+x[12]+2368359562&4294967295,A=S+(T<<20&4294967295|T>>>12),T=v+(A^S^L)+x[5]+4294588738&4294967295,v=A+(T<<4&4294967295|T>>>28),T=L+(v^A^S)+x[8]+2272392833&4294967295,L=v+(T<<11&4294967295|T>>>21),T=S+(L^v^A)+x[11]+1839030562&4294967295,S=L+(T<<16&4294967295|T>>>16),T=A+(S^L^v)+x[14]+4259657740&4294967295,A=S+(T<<23&4294967295|T>>>9),T=v+(A^S^L)+x[1]+2763975236&4294967295,v=A+(T<<4&4294967295|T>>>28),T=L+(v^A^S)+x[4]+1272893353&4294967295,L=v+(T<<11&4294967295|T>>>21),T=S+(L^v^A)+x[7]+4139469664&4294967295,S=L+(T<<16&4294967295|T>>>16),T=A+(S^L^v)+x[10]+3200236656&4294967295,A=S+(T<<23&4294967295|T>>>9),T=v+(A^S^L)+x[13]+681279174&4294967295,v=A+(T<<4&4294967295|T>>>28),T=L+(v^A^S)+x[0]+3936430074&4294967295,L=v+(T<<11&4294967295|T>>>21),T=S+(L^v^A)+x[3]+3572445317&4294967295,S=L+(T<<16&4294967295|T>>>16),T=A+(S^L^v)+x[6]+76029189&4294967295,A=S+(T<<23&4294967295|T>>>9),T=v+(A^S^L)+x[9]+3654602809&4294967295,v=A+(T<<4&4294967295|T>>>28),T=L+(v^A^S)+x[12]+3873151461&4294967295,L=v+(T<<11&4294967295|T>>>21),T=S+(L^v^A)+x[15]+530742520&4294967295,S=L+(T<<16&4294967295|T>>>16),T=A+(S^L^v)+x[2]+3299628645&4294967295,A=S+(T<<23&4294967295|T>>>9),T=v+(S^(A|~L))+x[0]+4096336452&4294967295,v=A+(T<<6&4294967295|T>>>26),T=L+(A^(v|~S))+x[7]+1126891415&4294967295,L=v+(T<<10&4294967295|T>>>22),T=S+(v^(L|~A))+x[14]+2878612391&4294967295,S=L+(T<<15&4294967295|T>>>17),T=A+(L^(S|~v))+x[5]+4237533241&4294967295,A=S+(T<<21&4294967295|T>>>11),T=v+(S^(A|~L))+x[12]+1700485571&4294967295,v=A+(T<<6&4294967295|T>>>26),T=L+(A^(v|~S))+x[3]+2399980690&4294967295,L=v+(T<<10&4294967295|T>>>22),T=S+(v^(L|~A))+x[10]+4293915773&4294967295,S=L+(T<<15&4294967295|T>>>17),T=A+(L^(S|~v))+x[1]+2240044497&4294967295,A=S+(T<<21&4294967295|T>>>11),T=v+(S^(A|~L))+x[8]+1873313359&4294967295,v=A+(T<<6&4294967295|T>>>26),T=L+(A^(v|~S))+x[15]+4264355552&4294967295,L=v+(T<<10&4294967295|T>>>22),T=S+(v^(L|~A))+x[6]+2734768916&4294967295,S=L+(T<<15&4294967295|T>>>17),T=A+(L^(S|~v))+x[13]+1309151649&4294967295,A=S+(T<<21&4294967295|T>>>11),T=v+(S^(A|~L))+x[4]+4149444226&4294967295,v=A+(T<<6&4294967295|T>>>26),T=L+(A^(v|~S))+x[11]+3174756917&4294967295,L=v+(T<<10&4294967295|T>>>22),T=S+(v^(L|~A))+x[2]+718787259&4294967295,S=L+(T<<15&4294967295|T>>>17),T=A+(L^(S|~v))+x[9]+3951481745&4294967295,R.g[0]=R.g[0]+v&4294967295,R.g[1]=R.g[1]+(S+(T<<21&4294967295|T>>>11))&4294967295,R.g[2]=R.g[2]+S&4294967295,R.g[3]=R.g[3]+L&4294967295}n.prototype.v=function(R,v){v===void 0&&(v=R.length);let A=v-this.blockSize,x=this.C,S=this.h,L=0;for(;L<v;){if(S==0)for(;L<=A;)s(this,R,L),L+=this.blockSize;if(typeof R=="string"){for(;L<v;)if(x[S++]=R.charCodeAt(L++),S==this.blockSize){s(this,x),S=0;break}}else for(;L<v;)if(x[S++]=R[L++],S==this.blockSize){s(this,x),S=0;break}}this.h=S,this.o+=v},n.prototype.A=function(){var R=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);R[0]=128;for(var v=1;v<R.length-8;++v)R[v]=0;v=this.o*8;for(var A=R.length-8;A<R.length;++A)R[A]=v&255,v/=256;for(this.v(R),R=Array(16),v=0,A=0;A<4;++A)for(let x=0;x<32;x+=8)R[v++]=this.g[A]>>>x&255;return R};function i(R,v){var A=o;return Object.prototype.hasOwnProperty.call(A,R)?A[R]:A[R]=v(R)}function a(R,v){this.h=v;let A=[],x=!0;for(let S=R.length-1;S>=0;S--){let L=R[S]|0;x&&L==v||(A[S]=L,x=!1)}this.g=A}var o={};function c(R){return-128<=R&&R<128?i(R,function(v){return new a([v|0],v<0?-1:0)}):new a([R|0],R<0?-1:0)}function l(R){if(isNaN(R)||!isFinite(R))return d;if(R<0)return O(l(-R));let v=[],A=1;for(let x=0;R>=A;x++)v[x]=R/A|0,A*=4294967296;return new a(v,0)}function h(R,v){if(R.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(R.charAt(0)=="-")return O(h(R.substring(1),v));if(R.indexOf("-")>=0)throw Error('number format error: interior "-" character');let A=l(Math.pow(v,8)),x=d;for(let L=0;L<R.length;L+=8){var S=Math.min(8,R.length-L);let T=parseInt(R.substring(L,L+S),v);S<8?(S=l(Math.pow(v,S)),x=x.j(S).add(l(T))):(x=x.j(A),x=x.add(l(T)))}return x}var d=c(0),m=c(1),I=c(16777216);r=a.prototype,r.m=function(){if(N(this))return-O(this).m();let R=0,v=1;for(let A=0;A<this.g.length;A++){let x=this.i(A);R+=(x>=0?x:4294967296+x)*v,v*=4294967296}return R},r.toString=function(R){if(R=R||10,R<2||36<R)throw Error("radix out of range: "+R);if(g(this))return"0";if(N(this))return"-"+O(this).toString(R);let v=l(Math.pow(R,6));var A=this;let x="";for(;;){let S=oe(A,v).g;A=J(A,S.j(v));let L=((A.g.length>0?A.g[0]:A.h)>>>0).toString(R);if(A=S,g(A))return L+x;for(;L.length<6;)L="0"+L;x=L+x}},r.i=function(R){return R<0?0:R<this.g.length?this.g[R]:this.h};function g(R){if(R.h!=0)return!1;for(let v=0;v<R.g.length;v++)if(R.g[v]!=0)return!1;return!0}function N(R){return R.h==-1}r.l=function(R){return R=J(this,R),N(R)?-1:g(R)?0:1};function O(R){let v=R.g.length,A=[];for(let x=0;x<v;x++)A[x]=~R.g[x];return new a(A,~R.h).add(m)}r.abs=function(){return N(this)?O(this):this},r.add=function(R){let v=Math.max(this.g.length,R.g.length),A=[],x=0;for(let S=0;S<=v;S++){let L=x+(this.i(S)&65535)+(R.i(S)&65535),T=(L>>>16)+(this.i(S)>>>16)+(R.i(S)>>>16);x=T>>>16,L&=65535,T&=65535,A[S]=T<<16|L}return new a(A,A[A.length-1]&-2147483648?-1:0)};function J(R,v){return R.add(O(v))}r.j=function(R){if(g(this)||g(R))return d;if(N(this))return N(R)?O(this).j(O(R)):O(O(this).j(R));if(N(R))return O(this.j(O(R)));if(this.l(I)<0&&R.l(I)<0)return l(this.m()*R.m());let v=this.g.length+R.g.length,A=[];for(var x=0;x<2*v;x++)A[x]=0;for(x=0;x<this.g.length;x++)for(let S=0;S<R.g.length;S++){let L=this.i(x)>>>16,T=this.i(x)&65535,Ue=R.i(S)>>>16,vn=R.i(S)&65535;A[2*x+2*S]+=T*vn,ne(A,2*x+2*S),A[2*x+2*S+1]+=L*vn,ne(A,2*x+2*S+1),A[2*x+2*S+1]+=T*Ue,ne(A,2*x+2*S+1),A[2*x+2*S+2]+=L*Ue,ne(A,2*x+2*S+2)}for(R=0;R<v;R++)A[R]=A[2*R+1]<<16|A[2*R];for(R=v;R<2*v;R++)A[R]=0;return new a(A,0)};function ne(R,v){for(;(R[v]&65535)!=R[v];)R[v+1]+=R[v]>>>16,R[v]&=65535,v++}function Y(R,v){this.g=R,this.h=v}function oe(R,v){if(g(v))throw Error("division by zero");if(g(R))return new Y(d,d);if(N(R))return v=oe(O(R),v),new Y(O(v.g),O(v.h));if(N(v))return v=oe(R,O(v)),new Y(O(v.g),v.h);if(R.g.length>30){if(N(R)||N(v))throw Error("slowDivide_ only works with positive integers.");for(var A=m,x=v;x.l(R)<=0;)A=De(A),x=De(x);var S=ge(A,1),L=ge(x,1);for(x=ge(x,2),A=ge(A,2);!g(x);){var T=L.add(x);T.l(R)<=0&&(S=S.add(A),L=T),x=ge(x,1),A=ge(A,1)}return v=J(R,S.j(v)),new Y(S,v)}for(S=d;R.l(v)>=0;){for(A=Math.max(1,Math.floor(R.m()/v.m())),x=Math.ceil(Math.log(A)/Math.LN2),x=x<=48?1:Math.pow(2,x-48),L=l(A),T=L.j(v);N(T)||T.l(R)>0;)A-=x,L=l(A),T=L.j(v);g(L)&&(L=m),S=S.add(L),R=J(R,T)}return new Y(S,R)}r.B=function(R){return oe(this,R).h},r.and=function(R){let v=Math.max(this.g.length,R.g.length),A=[];for(let x=0;x<v;x++)A[x]=this.i(x)&R.i(x);return new a(A,this.h&R.h)},r.or=function(R){let v=Math.max(this.g.length,R.g.length),A=[];for(let x=0;x<v;x++)A[x]=this.i(x)|R.i(x);return new a(A,this.h|R.h)},r.xor=function(R){let v=Math.max(this.g.length,R.g.length),A=[];for(let x=0;x<v;x++)A[x]=this.i(x)^R.i(x);return new a(A,this.h^R.h)};function De(R){let v=R.g.length+1,A=[];for(let x=0;x<v;x++)A[x]=R.i(x)<<1|R.i(x-1)>>>31;return new a(A,R.h)}function ge(R,v){let A=v>>5;v%=32;let x=R.g.length-A,S=[];for(let L=0;L<x;L++)S[L]=v>0?R.i(L+A)>>>v|R.i(L+A+1)<<32-v:R.i(L+A);return new a(S,R.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Qd=ey.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,tr=ey.Integer=a}).apply(typeof Z_<"u"?Z_:typeof self<"u"?self:typeof window<"u"?window:{});function gt(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var Cl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},nr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Yd,EA,Zi,Xd,Zo,El,Zd,ef,tf;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Cl=="object"&&Cl];for(var B=0;B<u.length;++B){var f=u[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var f=n;u=u.split(".");for(var E=0;E<u.length-1;E++){var M=u[E];if(!(M in f))break e;f=f[M]}u=u[u.length-1],E=f[u],B=B(E),B!=E&&B!=null&&e(f,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var f=[],E;for(E in B)Object.prototype.hasOwnProperty.call(B,E)&&f.push([E,B[E]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,f){return u.call.apply(u.bind,arguments)}function l(u,B,f){return l=c,l.apply(null,arguments)}function h(u,B){var f=Array.prototype.slice.call(arguments,1);return function(){var E=f.slice();return E.push.apply(E,arguments),u.apply(this,E)}}function d(u,B){function f(){}f.prototype=B.prototype,u.Z=B.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(E,M,H){for(var ie=Array(arguments.length-2),be=2;be<arguments.length;be++)ie[be-2]=arguments[be];return B.prototype[M].apply(E,ie)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function I(u){let B=u.length;if(B>0){let f=Array(B);for(let E=0;E<B;E++)f[E]=u[E];return f}return[]}function g(u,B){for(let E=1;E<arguments.length;E++){let M=arguments[E];var f=typeof M;if(f=f!="object"?f:M?Array.isArray(M)?"array":f:"null",f=="array"||f=="object"&&typeof M.length=="number"){f=u.length||0;let H=M.length||0;u.length=f+H;for(let ie=0;ie<H;ie++)u[f+ie]=M[ie]}else u.push(M)}}class N{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function O(u){a.setTimeout(()=>{throw u},0)}function J(){var u=R;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class ne{constructor(){this.h=this.g=null}add(B,f){let E=Y.get();E.set(B,f),this.h?this.h.next=E:this.g=E,this.h=E}}var Y=new N(()=>new oe,u=>u.reset());class oe{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let De,ge=!1,R=new ne,v=()=>{let u=Promise.resolve(void 0);De=()=>{u.then(A)}};function A(){for(var u;u=J();){try{u.h.call(u.g)}catch(f){O(f)}var B=Y;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}ge=!1}function x(){this.u=this.u,this.C=this.C}x.prototype.u=!1,x.prototype.dispose=function(){this.u||(this.u=!0,this.N())},x.prototype[Symbol.dispose]=function(){this.dispose()},x.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function S(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}S.prototype.h=function(){this.defaultPrevented=!0};var L=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return u})();function T(u){return/^[\s\xa0]*$/.test(u)}function Ue(u,B){S.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}d(Ue,S),Ue.prototype.init=function(u,B){let f=this.type=u.type,E=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(f=="mouseover"?B=u.fromElement:f=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,E?(this.clientX=E.clientX!==void 0?E.clientX:E.pageX,this.clientY=E.clientY!==void 0?E.clientY:E.pageY,this.screenX=E.screenX||0,this.screenY=E.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&Ue.Z.h.call(this)},Ue.prototype.h=function(){Ue.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var vn="closure_listenable_"+(Math.random()*1e6|0),lo=0;function mc(u,B,f,E,M){this.listener=u,this.proxy=null,this.src=B,this.type=f,this.capture=!!E,this.ha=M,this.key=++lo,this.da=this.fa=!1}function gn(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function fs(u,B,f){for(let E in u)B.call(f,u[E],E,u)}function ps(u,B){for(let f in u)B.call(void 0,u[f],f,u)}function ho(u){let B={};for(let f in u)B[f]=u[f];return B}let Li="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Bo(u,B){let f,E;for(let M=1;M<arguments.length;M++){E=arguments[M];for(f in E)u[f]=E[f];for(let H=0;H<Li.length;H++)f=Li[H],Object.prototype.hasOwnProperty.call(E,f)&&(u[f]=E[f])}}function Wn(u){this.src=u,this.g={},this.h=0}Wn.prototype.add=function(u,B,f,E,M){let H=u.toString();u=this.g[H],u||(u=this.g[H]=[],this.h++);let ie=gs(u,B,E,M);return ie>-1?(B=u[ie],f||(B.fa=!1)):(B=new mc(B,this.src,H,!!E,M),B.fa=f,u.push(B)),B};function An(u,B){let f=B.type;if(f in u.g){var E=u.g[f],M=Array.prototype.indexOf.call(E,B,void 0),H;(H=M>=0)&&Array.prototype.splice.call(E,M,1),H&&(gn(B),u.g[f].length==0&&(delete u.g[f],u.h--))}}function gs(u,B,f,E){for(let M=0;M<u.length;++M){let H=u[M];if(!H.da&&H.listener==B&&H.capture==!!f&&H.ha==E)return M}return-1}var fo="closure_lm_"+(Math.random()*1e6|0),Qn={};function Cc(u,B,f,E,M){if(Array.isArray(B)){for(let H=0;H<B.length;H++)Cc(u,B[H],f,E,M);return null}return f=yr(f),u&&u[vn]?u.J(B,f,o(E)?!!E.capture:!1,M):ms(u,B,f,!1,E,M)}function ms(u,B,f,E,M,H){if(!B)throw Error("Invalid event type");let ie=o(M)?!!M.capture:!!M,be=ht(u);if(be||(u[fo]=be=new Wn(u)),f=be.add(B,f,E,ie,H),f.proxy)return f;if(E=po(),f.proxy=E,E.src=u,E.listener=f,u.addEventListener)L||(M=ie),M===void 0&&(M=!1),u.addEventListener(B.toString(),E,M);else if(u.attachEvent)u.attachEvent(Ec(B.toString()),E);else if(u.addListener&&u.removeListener)u.addListener(E);else throw Error("addEventListener and attachEvent are unavailable.");return f}function po(){function u(f){return B.call(u.src,u.listener,f)}let B=Sn;return u}function _r(u,B,f,E,M){if(Array.isArray(B))for(var H=0;H<B.length;H++)_r(u,B[H],f,E,M);else E=o(E)?!!E.capture:!!E,f=yr(f),u&&u[vn]?(u=u.i,H=String(B).toString(),H in u.g&&(B=u.g[H],f=gs(B,f,E,M),f>-1&&(gn(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete u.g[H],u.h--)))):u&&(u=ht(u))&&(B=u.g[B.toString()],u=-1,B&&(u=gs(B,f,E,M)),(f=u>-1?B[u]:null)&&Cs(f))}function Cs(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[vn])An(B.i,u);else{var f=u.type,E=u.proxy;B.removeEventListener?B.removeEventListener(f,E,u.capture):B.detachEvent?B.detachEvent(Ec(f),E):B.addListener&&B.removeListener&&B.removeListener(E),(f=ht(B))?(An(f,u),f.h==0&&(f.src=null,B[fo]=null)):gn(u)}}}function Ec(u){return u in Qn?Qn[u]:Qn[u]="on"+u}function Sn(u,B){if(u.da)u=!0;else{B=new Ue(B,this);let f=u.listener,E=u.ha||u.src;u.fa&&Cs(u),u=f.call(E,B)}return u}function ht(u){return u=u[fo],u instanceof Wn?u:null}var St="__closure_events_fn_"+(Math.random()*1e9>>>0);function yr(u){return typeof u=="function"?u:(u[St]||(u[St]=function(B){return u.handleEvent(B)}),u[St])}function it(){x.call(this),this.i=new Wn(this),this.M=this,this.G=null}d(it,x),it.prototype[vn]=!0,it.prototype.removeEventListener=function(u,B,f,E){_r(this,u,B,f,E)};function Bt(u,B){var f,E=u.G;if(E)for(f=[];E;E=E.G)f.push(E);if(u=u.M,E=B.type||B,typeof B=="string")B=new S(B,u);else if(B instanceof S)B.target=B.target||u;else{var M=B;B=new S(E,u),Bo(B,M)}M=!0;let H,ie;if(f)for(ie=f.length-1;ie>=0;ie--)H=B.g=f[ie],M=Fi(H,E,!0,B)&&M;if(H=B.g=u,M=Fi(H,E,!0,B)&&M,M=Fi(H,E,!1,B)&&M,f)for(ie=0;ie<f.length;ie++)H=B.g=f[ie],M=Fi(H,E,!1,B)&&M}it.prototype.N=function(){if(it.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let f=u.g[B];for(let E=0;E<f.length;E++)gn(f[E]);delete u.g[B],u.h--}}this.G=null},it.prototype.J=function(u,B,f,E){return this.i.add(String(u),B,!1,f,E)},it.prototype.K=function(u,B,f,E){return this.i.add(String(u),B,!0,f,E)};function Fi(u,B,f,E){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let M=!0;for(let H=0;H<B.length;++H){let ie=B[H];if(ie&&!ie.da&&ie.capture==f){let be=ie.listener,ot=ie.ha||ie.src;ie.fa&&An(u.i,ie),M=be.call(ot,E)!==!1&&M}}return M&&!E.defaultPrevented}function RB(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function _c(u){u.g=RB(()=>{u.g=null,u.i&&(u.i=!1,_c(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class PB extends x{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:_c(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function rn(u){x.call(this),this.h=u,this.g={}}d(rn,x);var yc=[];function go(u){fs(u.g,function(B,f){this.g.hasOwnProperty(f)&&Cs(B)},u),u.g={}}rn.prototype.N=function(){rn.Z.N.call(this),go(this)},rn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Mi=a.JSON.stringify,Vi=a.JSON.parse,Es=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function mn(){}function Rt(){}var we={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function mo(){S.call(this,"d")}d(mo,S);function Pt(){S.call(this,"c")}d(Pt,S);var he={},Gi=null;function at(){return Gi=Gi||new it}he.Ia="serverreachability";function Co(u){S.call(this,he.Ia,u)}d(Co,S);function wr(u){let B=at();Bt(B,new Co(B))}he.STAT_EVENT="statevent";function Eo(u,B){S.call(this,he.STAT_EVENT,u),this.stat=B}d(Eo,S);function dt(u){let B=at();Bt(B,new Eo(B,u))}he.Ja="timingevent";function Ui(u,B){S.call(this,he.Ja,u),this.size=B}d(Ui,S);function Dr(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function _s(){this.g=!0}_s.prototype.ua=function(){this.g=!1};function NB(u,B,f,E,M,H){u.info(function(){if(u.g)if(H){var ie="",be=H.split("&");for(let He=0;He<be.length;He++){var ot=be[He].split("=");if(ot.length>1){let ft=ot[0];ot=ot[1];let Pn=ft.split("_");ie=Pn.length>=2&&Pn[1]=="type"?ie+(ft+"="+ot+"&"):ie+(ft+"=redacted&")}}}else ie=null;else ie=H;return"XMLHTTP REQ ("+E+") [attempt "+M+"]: "+B+`
`+f+`
`+ie})}function p(u,B,f,E,M,H,ie){u.info(function(){return"XMLHTTP RESP ("+E+") [ attempt "+M+"]: "+B+`
`+f+`
`+H+" "+ie})}function y(u,B,f,E){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+_(u,f)+(E?" "+E:"")})}function w(u,B){u.info(function(){return"TIMEOUT: "+B})}_s.prototype.info=function(){};function _(u,B){if(!u.g)return B;if(!B)return null;try{let H=JSON.parse(B);if(H){for(u=0;u<H.length;u++)if(Array.isArray(H[u])){var f=H[u];if(!(f.length<2)){var E=f[1];if(Array.isArray(E)&&!(E.length<1)){var M=E[0];if(M!="noop"&&M!="stop"&&M!="close")for(let ie=1;ie<E.length;ie++)E[ie]=""}}}}return Mi(H)}catch{return B}}var C={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},U={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Q;function pe(){}d(pe,mn),pe.prototype.g=function(){return new XMLHttpRequest},Q=new pe;function Z(u){return encodeURIComponent(String(u))}function F(u){var B=1;u=u.split(":");let f=[];for(;B>0&&u.length;)f.push(u.shift()),B--;return u.length&&f.push(u.join(":")),f}function ue(u,B,f,E){this.j=u,this.i=B,this.l=f,this.S=E||1,this.V=new rn(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Ee}function Ee(){this.i=null,this.g="",this.h=!1}var Ne={},Cn={};function kB(u,B,f){u.M=1,u.A=Dc(Rn(B)),u.u=f,u.R=!0,LC(u,null)}function LC(u,B){u.F=Date.now(),wc(u),u.B=Rn(u.A);var f=u.B,E=u.S;Array.isArray(E)||(E=[String(E)]),WC(f.i,"t",E),u.C=0,f=u.j.L,u.h=new Ee,u.g=dE(u.j,f?B:null,!u.u),u.P>0&&(u.O=new PB(l(u.Y,u,u.g),u.P)),B=u.V,f=u.g,E=u.ba;var M="readystatechange";Array.isArray(M)||(M&&(yc[0]=M.toString()),M=yc);for(let H=0;H<M.length;H++){let ie=Cc(f,M[H],E||B.handleEvent,!1,B.h||B);if(!ie)break;B.g[ie.key]=ie}B=u.J?ho(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),wr(),NB(u.i,u.v,u.B,u.l,u.S,u.u)}ue.prototype.ba=function(u){u=u.target;let B=this.O;B&&br(u)==3?B.j():this.Y(u)},ue.prototype.Y=function(u){try{if(u==this.g)e:{let be=br(this.g),ot=this.g.ya(),He=this.g.ca();if(!(be<3)&&(be!=3||this.g&&(this.h.h||this.g.la()||nE(this.g)))){this.K||be!=4||ot==7||(ot==8||He<=0?wr(3):wr(2)),OB(this);var B=this.g.ca();this.X=B;var f=GT(this);if(this.o=B==200,p(this.i,this.v,this.B,this.l,this.S,be,B),this.o){if(this.U&&!this.L){t:{if(this.g){var E,M=this.g;if((E=M.g?M.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(E)){var H=E;break t}}H=null}if(u=H)y(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,xB(this,u);else{this.o=!1,this.m=3,dt(12),ys(this),_o(this);break e}}if(this.R){u=!0;let ft;for(;!this.K&&this.C<f.length;)if(ft=UT(this,f),ft==Cn){be==4&&(this.m=4,dt(14),u=!1),y(this.i,this.l,null,"[Incomplete Response]");break}else if(ft==Ne){this.m=4,dt(15),y(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else y(this.i,this.l,ft,null),xB(this,ft);if(FC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),be!=4||f.length!=0||this.h.h||(this.m=1,dt(16),u=!1),this.o=this.o&&u,!u)y(this.i,this.l,f,"[Invalid Chunked Response]"),ys(this),_o(this);else if(f.length>0&&!this.W){this.W=!0;var ie=this.j;ie.g==this&&ie.aa&&!ie.P&&(ie.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),HB(ie),ie.P=!0,dt(11))}}else y(this.i,this.l,f,null),xB(this,f);be==4&&ys(this),this.o&&!this.K&&(be==4?cE(this.j,this):(this.o=!1,wc(this)))}else tb(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,dt(12)):(this.m=0,dt(13)),ys(this),_o(this)}}}catch{}};function GT(u){if(!FC(u))return u.g.la();let B=nE(u.g);if(B==="")return"";let f="",E=B.length,M=br(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return ys(u),_o(u),"";u.h.i=new a.TextDecoder}for(let H=0;H<E;H++)u.h.h=!0,f+=u.h.i.decode(B[H],{stream:!(M&&H==E-1)});return B.length=0,u.h.g+=f,u.C=0,u.h.g}function FC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function UT(u,B){var f=u.C,E=B.indexOf(`
`,f);return E==-1?Cn:(f=Number(B.substring(f,E)),isNaN(f)?Ne:(E+=1,E+f>B.length?Cn:(B=B.slice(E,E+f),u.C=E+f,B)))}ue.prototype.cancel=function(){this.K=!0,ys(this)};function wc(u){u.T=Date.now()+u.H,MC(u,u.H)}function MC(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Dr(l(u.aa,u),B)}function OB(u){u.D&&(a.clearTimeout(u.D),u.D=null)}ue.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(w(this.i,this.B),this.M!=2&&(wr(),dt(17)),ys(this),this.m=2,_o(this)):MC(this,this.T-u)};function _o(u){u.j.I==0||u.K||cE(u.j,u)}function ys(u){OB(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,go(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function xB(u,B){try{var f=u.j;if(f.I!=0&&(f.g==u||LB(f.h,u))){if(!u.L&&LB(f.h,u)&&f.I==3){try{var E=f.Ba.g.parse(B)}catch{E=null}if(Array.isArray(E)&&E.length==3){var M=E;if(M[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)Sc(f),vc(f);else break e;UB(f),dt(18)}}else f.xa=M[1],0<f.xa-f.K&&M[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Dr(l(f.Va,f),6e3));UC(f.h)<=1&&f.ta&&(f.ta=void 0)}else Ds(f,11)}else if((u.L||f.g==u)&&Sc(f),!T(B))for(M=f.Ba.g.parse(B),B=0;B<M.length;B++){let He=M[B],ft=He[0];if(!(ft<=f.K))if(f.K=ft,He=He[1],f.I==2)if(He[0]=="c"){f.M=He[1],f.ba=He[2];let Pn=He[3];Pn!=null&&(f.ka=Pn,f.j.info("VER="+f.ka));let Is=He[4];Is!=null&&(f.za=Is,f.j.info("SVER="+f.za));let vr=He[5];vr!=null&&typeof vr=="number"&&vr>0&&(E=1.5*vr,f.O=E,f.j.info("backChannelRequestTimeoutMs_="+E)),E=f;let Ar=u.g;if(Ar){let Pc=Ar.g?Ar.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Pc){var H=E.h;H.g||Pc.indexOf("spdy")==-1&&Pc.indexOf("quic")==-1&&Pc.indexOf("h2")==-1||(H.j=H.l,H.g=new Set,H.h&&(FB(H,H.h),H.h=null))}if(E.G){let jB=Ar.g?Ar.g.getResponseHeader("X-HTTP-Session-Id"):null;jB&&(E.wa=jB,Ke(E.J,E.G,jB))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),E=f;var ie=u;if(E.na=BE(E,E.L?E.ba:null,E.W),ie.L){HC(E.h,ie);var be=ie,ot=E.O;ot&&(be.H=ot),be.D&&(OB(be),wc(be)),E.g=ie}else oE(E);f.i.length>0&&Ac(f)}else He[0]!="stop"&&He[0]!="close"||Ds(f,7);else f.I==3&&(He[0]=="stop"||He[0]=="close"?He[0]=="stop"?Ds(f,7):GB(f):He[0]!="noop"&&f.l&&f.l.qa(He),f.A=0)}}wr(4)}catch{}}var HT=class{constructor(u,B){this.g=u,this.map=B}};function VC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function GC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function UC(u){return u.h?1:u.g?u.g.size:0}function LB(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function FB(u,B){u.g?u.g.add(B):u.h=B}function HC(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}VC.prototype.cancel=function(){if(this.i=jC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function jC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let f of u.g.values())B=B.concat(f.G);return B}return I(u.i)}var qC=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function jT(u,B){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let E=u[f].indexOf("="),M,H=null;E>=0?(M=u[f].substring(0,E),H=u[f].substring(E+1)):M=u[f],B(M,H?decodeURIComponent(H.replace(/\+/g," ")):"")}}}function Ir(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof Ir?(this.l=u.l,yo(this,u.j),this.o=u.o,this.g=u.g,wo(this,u.u),this.h=u.h,MB(this,QC(u.i)),this.m=u.m):u&&(B=String(u).match(qC))?(this.l=!1,yo(this,B[1]||"",!0),this.o=Do(B[2]||""),this.g=Do(B[3]||"",!0),wo(this,B[4]),this.h=Do(B[5]||"",!0),MB(this,B[6]||"",!0),this.m=Do(B[7]||"")):(this.l=!1,this.i=new To(null,this.l))}Ir.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(Io(B,$C,!0),":");var f=this.g;return(f||B=="file")&&(u.push("//"),(B=this.o)&&u.push(Io(B,$C,!0),"@"),u.push(Z(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(Io(f,f.charAt(0)=="/"?KT:$T,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",Io(f,zT)),u.join("")},Ir.prototype.resolve=function(u){let B=Rn(this),f=!!u.j;f?yo(B,u.j):f=!!u.o,f?B.o=u.o:f=!!u.g,f?B.g=u.g:f=u.u!=null;var E=u.h;if(f)wo(B,u.u);else if(f=!!u.h){if(E.charAt(0)!="/")if(this.g&&!this.h)E="/"+E;else{var M=B.h.lastIndexOf("/");M!=-1&&(E=B.h.slice(0,M+1)+E)}if(M=E,M==".."||M==".")E="";else if(M.indexOf("./")!=-1||M.indexOf("/.")!=-1){E=M.lastIndexOf("/",0)==0,M=M.split("/");let H=[];for(let ie=0;ie<M.length;){let be=M[ie++];be=="."?E&&ie==M.length&&H.push(""):be==".."?((H.length>1||H.length==1&&H[0]!="")&&H.pop(),E&&ie==M.length&&H.push("")):(H.push(be),E=!0)}E=H.join("/")}else E=M}return f?B.h=E:f=u.i.toString()!=="",f?MB(B,QC(u.i)):f=!!u.m,f&&(B.m=u.m),B};function Rn(u){return new Ir(u)}function yo(u,B,f){u.j=f?Do(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function wo(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function MB(u,B,f){B instanceof To?(u.i=B,WT(u.i,u.l)):(f||(B=Io(B,JT)),u.i=new To(B,u.l))}function Ke(u,B,f){u.i.set(B,f)}function Dc(u){return Ke(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Do(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Io(u,B,f){return typeof u=="string"?(u=encodeURI(u).replace(B,qT),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function qT(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var $C=/[#\/\?@]/g,$T=/[#\?:]/g,KT=/[#\?]/g,JT=/[#\?@]/g,zT=/#/g;function To(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function ws(u){u.g||(u.g=new Map,u.h=0,u.i&&jT(u.i,function(B,f){u.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=To.prototype,r.add=function(u,B){ws(this),this.i=null,u=Hi(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(B),this.h+=1,this};function KC(u,B){ws(u),B=Hi(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function JC(u,B){return ws(u),B=Hi(u,B),u.g.has(B)}r.forEach=function(u,B){ws(this),this.g.forEach(function(f,E){f.forEach(function(M){u.call(B,M,E,this)},this)},this)};function zC(u,B){ws(u);let f=[];if(typeof B=="string")JC(u,B)&&(f=f.concat(u.g.get(Hi(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)f=f.concat(u[B]);return f}r.set=function(u,B){return ws(this),this.i=null,u=Hi(this,u),JC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=zC(this,u),u.length>0?String(u[0]):B):B};function WC(u,B,f){KC(u,B),f.length>0&&(u.i=null,u.g.set(Hi(u,B),I(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let E=0;E<B.length;E++){var f=B[E];let M=Z(f);f=zC(this,f);for(let H=0;H<f.length;H++){let ie=M;f[H]!==""&&(ie+="="+Z(f[H])),u.push(ie)}}return this.i=u.join("&")};function QC(u){let B=new To;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Hi(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function WT(u,B){B&&!u.j&&(ws(u),u.i=null,u.g.forEach(function(f,E){let M=E.toLowerCase();E!=M&&(KC(this,E),WC(this,M,f))},u)),u.j=B}function QT(u,B){let f=new _s;if(a.Image){let E=new Image;E.onload=h(Tr,f,"TestLoadImage: loaded",!0,B,E),E.onerror=h(Tr,f,"TestLoadImage: error",!1,B,E),E.onabort=h(Tr,f,"TestLoadImage: abort",!1,B,E),E.ontimeout=h(Tr,f,"TestLoadImage: timeout",!1,B,E),a.setTimeout(function(){E.ontimeout&&E.ontimeout()},1e4),E.src=u}else B(!1)}function YT(u,B){let f=new _s,E=new AbortController,M=setTimeout(()=>{E.abort(),Tr(f,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:E.signal}).then(H=>{clearTimeout(M),H.ok?Tr(f,"TestPingServer: ok",!0,B):Tr(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(M),Tr(f,"TestPingServer: error",!1,B)})}function Tr(u,B,f,E,M){try{M&&(M.onload=null,M.onerror=null,M.onabort=null,M.ontimeout=null),E(f)}catch{}}function XT(){this.g=new Es}function Ic(u){this.i=u.Sb||null,this.h=u.ab||!1}d(Ic,mn),Ic.prototype.g=function(){return new Tc(this.i,this.h)};function Tc(u,B){it.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(Tc,it),r=Tc.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,vo(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,bo(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,vo(this)),this.g&&(this.readyState=3,vo(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;YC(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function YC(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?bo(this):vo(this),this.readyState==3&&YC(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,bo(this))},r.Na=function(u){this.g&&(this.response=u,bo(this))},r.ga=function(){this.g&&bo(this)};function bo(u){u.readyState=4,u.l=null,u.j=null,u.B=null,vo(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=B.next();return u.join(`\r
`)};function vo(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Tc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function XC(u){let B="";return fs(u,function(f,E){B+=E,B+=":",B+=f,B+=`\r
`}),B}function VB(u,B,f){e:{for(E in f){var E=!1;break e}E=!0}E||(f=XC(f),typeof u=="string"?f!=null&&Z(f):Ke(u,B,f))}function We(u){it.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(We,it);var ZT=/^https?$/i,eb=["POST","PUT"];r=We.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,f,E){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Q.g(),this.g.onreadystatechange=m(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(H){ZC(this,H);return}if(u=f||"",f=new Map(this.headers),E)if(Object.getPrototypeOf(E)===Object.prototype)for(var M in E)f.set(M,E[M]);else if(typeof E.keys=="function"&&typeof E.get=="function")for(let H of E.keys())f.set(H,E.get(H));else throw Error("Unknown input type for opt_headers: "+String(E));E=Array.from(f.keys()).find(H=>H.toLowerCase()=="content-type"),M=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(eb,B,void 0)>=0)||E||M||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[H,ie]of f)this.g.setRequestHeader(H,ie);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(H){ZC(this,H)}};function ZC(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,eE(u),bc(u)}function eE(u){u.A||(u.A=!0,Bt(u,"complete"),Bt(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,Bt(this,"complete"),Bt(this,"abort"),bc(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),bc(this,!0)),We.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?tE(this):this.Xa())},r.Xa=function(){tE(this)};function tE(u){if(u.h&&typeof i<"u"){if(u.v&&br(u)==4)setTimeout(u.Ca.bind(u),0);else if(Bt(u,"readystatechange"),br(u)==4){u.h=!1;try{let H=u.ca();e:switch(H){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var E;if(E=H===0){let ie=String(u.D).match(qC)[1]||null;!ie&&a.self&&a.self.location&&(ie=a.self.location.protocol.slice(0,-1)),E=!ZT.test(ie?ie.toLowerCase():"")}f=E}if(f)Bt(u,"complete"),Bt(u,"success");else{u.o=6;try{var M=br(u)>2?u.g.statusText:""}catch{M=""}u.l=M+" ["+u.ca()+"]",eE(u)}}finally{bc(u)}}}}function bc(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,B||Bt(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function br(u){return u.g?u.g.readyState:0}r.ca=function(){try{return br(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),Vi(B)}};function nE(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function tb(u){let B={};u=(u.g&&br(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let E=0;E<u.length;E++){if(T(u[E]))continue;var f=F(u[E]);let M=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let H=B[M]||[];B[M]=H,H.push(f)}ps(B,function(E){return E.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ao(u,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||B}function rE(u){this.za=0,this.i=[],this.j=new _s,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ao("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ao("baseRetryDelayMs",5e3,u),this.Za=Ao("retryDelaySeedMs",1e4,u),this.Ta=Ao("forwardChannelMaxRetries",2,u),this.va=Ao("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new VC(u&&u.concurrentRequestLimit),this.Ba=new XT,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=rE.prototype,r.ka=8,r.I=1,r.connect=function(u,B,f,E){dt(0),this.W=u,this.H=B||{},f&&E!==void 0&&(this.H.OSID=f,this.H.OAID=E),this.F=this.X,this.J=BE(this,null,this.W),Ac(this)};function GB(u){if(sE(u),u.I==3){var B=u.V++,f=Rn(u.J);if(Ke(f,"SID",u.M),Ke(f,"RID",B),Ke(f,"TYPE","terminate"),So(u,f),B=new ue(u,u.j,B),B.M=2,B.A=Dc(Rn(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=dE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),wc(B)}hE(u)}function vc(u){u.g&&(HB(u),u.g.cancel(),u.g=null)}function sE(u){vc(u),u.v&&(a.clearTimeout(u.v),u.v=null),Sc(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function Ac(u){if(!GC(u.h)&&!u.m){u.m=!0;var B=u.Ea;De||v(),ge||(De(),ge=!0),R.add(B,u),u.D=0}}function nb(u,B){return UC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Dr(l(u.Ea,u,B),lE(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let M=new ue(this,this.j,u),H=this.o;if(this.U&&(H?(H=ho(H),Bo(H,this.U)):H=this.U),this.u!==null||this.R||(M.J=H,H=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var E=this.i[f];if("__data__"in E.map&&(E=E.map.__data__,typeof E=="string")){E=E.length;break t}E=void 0}if(E===void 0)break;if(B+=E,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=aE(this,M,B),f=Rn(this.J),Ke(f,"RID",u),Ke(f,"CVER",22),this.G&&Ke(f,"X-HTTP-Session-Id",this.G),So(this,f),H&&(this.R?B="headers="+Z(XC(H))+"&"+B:this.u&&VB(f,this.u,H)),FB(this.h,M),this.Ra&&Ke(f,"TYPE","init"),this.S?(Ke(f,"$req",B),Ke(f,"SID","null"),M.U=!0,kB(M,f,null)):kB(M,f,B),this.I=2}}else this.I==3&&(u?iE(this,u):this.i.length==0||GC(this.h)||iE(this))};function iE(u,B){var f;B?f=B.l:f=u.V++;let E=Rn(u.J);Ke(E,"SID",u.M),Ke(E,"RID",f),Ke(E,"AID",u.K),So(u,E),u.u&&u.o&&VB(E,u.u,u.o),f=new ue(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),B&&(u.i=B.G.concat(u.i)),B=aE(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),FB(u.h,f),kB(f,E,B)}function So(u,B){u.H&&fs(u.H,function(f,E){Ke(B,E,f)}),u.l&&fs({},function(f,E){Ke(B,E,f)})}function aE(u,B,f){f=Math.min(u.i.length,f);let E=u.l?l(u.l.Ka,u.l,u):null;e:{var M=u.i;let be=-1;for(;;){let ot=["count="+f];be==-1?f>0?(be=M[0].g,ot.push("ofs="+be)):be=0:ot.push("ofs="+be);let He=!0;for(let ft=0;ft<f;ft++){var H=M[ft].g;let Pn=M[ft].map;if(H-=be,H<0)be=Math.max(0,M[ft].g-100),He=!1;else try{H="req"+H+"_"||"";try{var ie=Pn instanceof Map?Pn:Object.entries(Pn);for(let[Is,vr]of ie){let Ar=vr;o(vr)&&(Ar=Mi(vr)),ot.push(H+Is+"="+encodeURIComponent(Ar))}}catch(Is){throw ot.push(H+"type="+encodeURIComponent("_badmap")),Is}}catch{E&&E(Pn)}}if(He){ie=ot.join("&");break e}}ie=void 0}return u=u.i.splice(0,f),B.G=u,ie}function oE(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;De||v(),ge||(De(),ge=!0),R.add(B,u),u.A=0}}function UB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Dr(l(u.Da,u),lE(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,uE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Dr(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,dt(10),vc(this),uE(this))};function HB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function uE(u){u.g=new ue(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=Rn(u.na);Ke(B,"RID","rpc"),Ke(B,"SID",u.M),Ke(B,"AID",u.K),Ke(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&Ke(B,"TO",u.ia),Ke(B,"TYPE","xmlhttp"),So(u,B),u.u&&u.o&&VB(B,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=Dc(Rn(B)),f.u=null,f.R=!0,LC(f,u)}r.Va=function(){this.C!=null&&(this.C=null,vc(this),UB(this),dt(19))};function Sc(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function cE(u,B){var f=null;if(u.g==B){Sc(u),HB(u),u.g=null;var E=2}else if(LB(u.h,B))f=B.G,HC(u.h,B),E=1;else return;if(u.I!=0){if(B.o)if(E==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var M=u.D;E=at(),Bt(E,new Ui(E,f)),Ac(u)}else oE(u);else if(M=B.m,M==3||M==0&&B.X>0||!(E==1&&nb(u,B)||E==2&&UB(u)))switch(f&&f.length>0&&(B=u.h,B.i=B.i.concat(f)),M){case 1:Ds(u,5);break;case 4:Ds(u,10);break;case 3:Ds(u,6);break;default:Ds(u,2)}}}function lE(u,B){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*B}function Ds(u,B){if(u.j.info("Error code "+B),B==2){var f=l(u.bb,u),E=u.Ua;let M=!E;E=new Ir(E||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||yo(E,"https"),Dc(E),M?QT(E.toString(),f):YT(E.toString(),f)}else dt(2);u.I=0,u.l&&u.l.pa(B),hE(u),sE(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),dt(2)):(this.j.info("Failed to ping google.com"),dt(1))};function hE(u){if(u.I=0,u.ja=[],u.l){let B=jC(u.h);(B.length!=0||u.i.length!=0)&&(g(u.ja,B),g(u.ja,u.i),u.h.i.length=0,I(u.i),u.i.length=0),u.l.oa()}}function BE(u,B,f){var E=f instanceof Ir?Rn(f):new Ir(f);if(E.g!="")B&&(E.g=B+"."+E.g),wo(E,E.u);else{var M=a.location;E=M.protocol,B=B?B+"."+M.hostname:M.hostname,M=+M.port;let H=new Ir(null);E&&yo(H,E),B&&(H.g=B),M&&wo(H,M),f&&(H.h=f),E=H}return f=u.G,B=u.wa,f&&B&&Ke(E,f,B),Ke(E,"VER",u.ka),So(u,E),E}function dE(u,B,f){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new We(new Ic({ab:f})):new We(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function fE(){}r=fE.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function Rc(){}Rc.prototype.g=function(u,B){return new Wt(u,B)};function Wt(u,B){it.call(this),this.g=new rE(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!T(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!T(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new ji(this)}d(Wt,it),Wt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Wt.prototype.close=function(){GB(this.g)},Wt.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=Mi(u),u=f);B.i.push(new HT(B.Ya++,u)),B.I==3&&Ac(B)},Wt.prototype.N=function(){this.g.l=null,delete this.j,GB(this.g),delete this.g,Wt.Z.N.call(this)};function pE(u){mo.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let f in B){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}d(pE,mo);function gE(){Pt.call(this),this.status=1}d(gE,Pt);function ji(u){this.g=u}d(ji,fE),ji.prototype.ra=function(){Bt(this.g,"a")},ji.prototype.qa=function(u){Bt(this.g,new pE(u))},ji.prototype.pa=function(u){Bt(this.g,new gE)},ji.prototype.oa=function(){Bt(this.g,"b")},Rc.prototype.createWebChannel=Rc.prototype.g,Wt.prototype.send=Wt.prototype.o,Wt.prototype.open=Wt.prototype.m,Wt.prototype.close=Wt.prototype.close,tf=nr.createWebChannelTransport=function(){return new Rc},ef=nr.getStatEventTarget=function(){return at()},Zd=nr.Event=he,El=nr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},C.NO_ERROR=0,C.TIMEOUT=8,C.HTTP_ERROR=6,Zo=nr.ErrorCode=C,U.COMPLETE="complete",Xd=nr.EventType=U,Rt.EventType=we,we.OPEN="a",we.CLOSE="b",we.ERROR="c",we.MESSAGE="d",it.prototype.listen=it.prototype.J,Zi=nr.WebChannel=Rt,EA=nr.FetchXmlHttpFactory=Ic,We.prototype.listenOnce=We.prototype.K,We.prototype.getLastError=We.prototype.Ha,We.prototype.getLastErrorCode=We.prototype.ya,We.prototype.getStatus=We.prototype.ca,We.prototype.getResponseJson=We.prototype.La,We.prototype.getResponseText=We.prototype.la,We.prototype.send=We.prototype.ea,We.prototype.setWithCredentials=We.prototype.Fa,Yd=nr.XhrIo=We}).apply(typeof Cl<"u"?Cl:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var $=class Fs{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Fs.CLASS_NL|Fs.DOT_NL;static PERL=Fs.CLASS_NL|Fs.ONE_LINE|Fs.PERL_X|Fs.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},It={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ru=128,uf=new Int32Array(ru),cf=new Int32Array(ru),_l=65535;for(let r=0;r<ru;r++)r>=97&&r<=122?uf[r]=r-32:uf[r]=r,r>=65&&r<=90?cf[r]=r+32:cf[r]=r;var K=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<ru)return uf[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>_l?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>_l?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<ru)return cf[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>_l?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>_l?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},D=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},_A="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Ny=new Uint8Array(256);for(let r=0;r<64;r++)Ny[_A.charCodeAt(r)]=r;var ky=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Ny[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},b=(r,e)=>{let t=ky(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},yA=r=>{let e=ky(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},yl=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Vt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=yA("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new D(b("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new yl({C:()=>new D(b("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new D(b("AfgDgB",!0)),Cf:()=>new D(b("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new D(b("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new D(b("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new D(b("gg2B--B",!0)),L:()=>new D(b("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new D(b("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new D(b("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new D(b("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new D(b("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new D(b("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new D(b("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new D(b("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new D(b("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new D(b("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new D(b("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new D(b("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new D(b("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new D(b("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new D(b("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new D(b("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new D(b("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new D(b("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new D(b("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new D(b("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new D(b("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new D(b("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new D(b("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new D(b("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new D(b("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new D(b("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new D(b("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new D(b("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new D(b("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new D(b("ohIA",!0)),Zp:()=>new D(b("phIA",!0)),Zs:()=>new D(b("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new D(b("wBJIFbF",!0)),Alphabetic:()=>new D(b("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new D(b("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new D(b("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new D(b("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new D(b("7-8DE",!0)),Emoji_Modifier_Base:()=>new D(b("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new D(b("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new D(b("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new D(b("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new D(b("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new D(b("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new D(b("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new D(b("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new D(b("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new D(b("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new yl({Adlam:()=>new D(b("go6DrCFJFB",!0)),Ahom:()=>new D(b("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new D(b("ggxCmS",!0)),Arabic:()=>new D(b("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new D(b("xpBlBDxBDCks9BE",!0)),Avestan:()=>new D(b("g4iC1BEG",!0)),Balinese:()=>new D(b("g4GsCCxB",!0)),Bamum:()=>new D(b("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new D(b("w26CdDF",!0)),Batak:()=>new D(b("g+GzBJD",!0)),Bengali:()=>new D(b("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new D(b("g17CYDY",!0)),Bhaiksuki:()=>new D(b("ggnCICsBCNLc",!0)),Bopomofo:()=>new D(b("qXB6wLqBxDf",!0)),Brahmi:()=>new D(b("ggkCtCFjBKA",!0)),Braille:()=>new D(b("ggK-H",!0)),Buginese:()=>new D(b("gwGbDB",!0)),Buhid:()=>new D(b("g6FT",!0)),Canadian_Aboriginal:()=>new D(b("ggF-TxRlC7tgCP",!0)),Carian:()=>new D(b("g1gCwB",!0)),Caucasian_Albanian:()=>new D(b("wphCzBMA",!0)),Chakma:()=>new D(b("gokC0BCR",!0)),Cham:()=>new D(b("gwqB2BKNDJDD",!0)),Cherokee:()=>new D(b("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new D(b("w9jCb",!0)),Common:()=>new D(b("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new D(b("ifNxkKzDGG",!0)),Cuneiform:()=>new D(b("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new D(b("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new D(b("w8rCiD",!0)),Cyrillic:()=>new D(b("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new D(b("gghCvC",!0)),Devanagari:()=>new D(b("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new D(b("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new D(b("ggmC7B",!0)),Duployan:()=>new D(b("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new D(b("ggsC1iBL68D",!0)),Elbasan:()=>new D(b("gohCnB",!0)),Elymaic:()=>new D(b("g-jCW",!0)),Ethiopic:()=>new D(b("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new D(b("gqjClBEcJB",!0)),Georgian:()=>new D(b("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new D(b("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new D(b("w5gCa",!0)),Grantha:()=>new D(b("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new D(b("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new D(b("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new D(b("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new D(b("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new D(b("go4C5B",!0)),Han:()=>new D(b("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new D(b("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new D(b("gojCnBJJ",!0)),Hanunoo:()=>new D(b("g5FU",!0)),Hatran:()=>new D(b("gniCSCBGE",!0)),Hebrew:()=>new D(b("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new D(b("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new D(b("giiCVCI",!0)),Inherited:()=>new D(b("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new D(b("g7iCSGH",!0)),Inscriptional_Parthian:()=>new D(b("g6iCVDH",!0)),Javanese:()=>new D(b("gsqBtCDJFB",!0)),Kaithi:()=>new D(b("gkkCiCLA",!0)),Kannada:()=>new D(b("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new D(b("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new D(b("g4nCQCoBEc",!0)),Kayah_Li:()=>new D(b("goqBtBCA",!0)),Kharoshthi:()=>new D(b("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new D(b("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new D(b("g8F9CDJHJnPf",!0)),Khojki:()=>new D(b("gwkCRCuB",!0)),Khudawadi:()=>new D(b("w1kC6BGJ",!0)),Kirat_Rai:()=>new D(b("gq7C5B",!0)),Lao:()=>new D(b("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new D(b("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new D(b("ggH3BEOEC",!0)),Limbu:()=>new D(b("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new D(b("gwhC2JKVLH",!0)),Linear_B:()=>new D(b("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new D(b("wmpBvBx1eA",!0)),Lycian:()=>new D(b("g0gCc",!0)),Lydian:()=>new D(b("gpiCZGA",!0)),Mahajani:()=>new D(b("wqkCmB",!0)),Makasar:()=>new D(b("g3nCY",!0)),Malayalam:()=>new D(b("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new D(b("giCbDA",!0)),Manichaean:()=>new D(b("g2iCmBFL",!0)),Marchen:()=>new D(b("wjnCfDVCN",!0)),Masaram_Gondi:()=>new D(b("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new D(b("gy7C6C",!0)),Meetei_Mayek:()=>new D(b("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new D(b("gg6DkGDP",!0)),Meroitic_Cursive:()=>new D(b("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new D(b("gsiCf",!0)),Miao:()=>new D(b("g47CqCF4BIQ",!0)),Modi:()=>new D(b("gwlCkCMJ",!0)),Mongolian:()=>new D(b("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new D(b("gy6CeCJFB",!0)),Multani:()=>new D(b("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new D(b("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new D(b("gkiCeJI",!0)),Nag_Mundari:()=>new D(b("wm5DpB",!0)),Nandinagari:()=>new D(b("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new D(b("gsGrBFZHKEB",!0)),Newa:()=>new D(b("gglC7CCE",!0)),Nko:()=>new D(b("g+B6BDC",!0)),Nushu:()=>new D(b("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new D(b("go4DsBENDJFB",!0)),Ogham:()=>new D(b("g0Fc",!0)),Ol_Chiki:()=>new D(b("wiHvB",!0)),Ol_Onal:()=>new D(b("wu5DqBFA",!0)),Old_Hungarian:()=>new D(b("gkjCyBOyBIF",!0)),Old_Italic:()=>new D(b("g4gCjBKC",!0)),Old_North_Arabian:()=>new D(b("g0iCf",!0)),Old_Permic:()=>new D(b("w6gCqB",!0)),Old_Persian:()=>new D(b("g9gCjBFN",!0)),Old_Sogdian:()=>new D(b("g4jCnB",!0)),Old_South_Arabian:()=>new D(b("gziCf",!0)),Old_Turkic:()=>new D(b("ggjCoC",!0)),Old_Uyghur:()=>new D(b("w7jCZ",!0)),Oriya:()=>new D(b("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new D(b("wlhCjBFjB",!0)),Osmanya:()=>new D(b("gkhCdDJ",!0)),Pahawh_Hmong:()=>new D(b("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new D(b("gjiCf",!0)),Pau_Cin_Hau:()=>new D(b("g2mC4B",!0)),Phags_Pa:()=>new D(b("giqB3B",!0)),Phoenician:()=>new D(b("goiCbEA",!0)),Psalter_Pahlavi:()=>new D(b("g8iCRIDNG",!0)),Rejang:()=>new D(b("wpqBjBMA",!0)),Runic:()=>new D(b("g1FqCEK",!0)),Samaritan:()=>new D(b("ggCtBDO",!0)),Saurashtra:()=>new D(b("gkqBlCJL",!0)),Sharada:()=>new D(b("gskC-ChsCH",!0)),Shavian:()=>new D(b("wihCvB",!0)),Siddham:()=>new D(b("gslC1BDlB",!0)),Sidetic:()=>new D(b("gqiCZ",!0)),SignWriting:()=>new D(b("gg2DrUQECO",!0)),Sinhala:()=>new D(b("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new D(b("w5jCpB",!0)),Sora_Sompeng:()=>new D(b("wmkCYIJ",!0)),Soyombo:()=>new D(b("wymCyC",!0)),Sundanese:()=>new D(b("g8G-BhIH",!0)),Sunuwar:()=>new D(b("g+mChBPJ",!0)),Syloti_Nagri:()=>new D(b("ggqBsB",!0)),Syriac:()=>new D(b("g4BNC7BDCxIK",!0)),Tagalog:()=>new D(b("g4FVKA",!0)),Tagbanwa:()=>new D(b("g7FMCCCB",!0)),Tai_Le:()=>new D(b("wqGdDE",!0)),Tai_Tham:()=>new D(b("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new D(b("g0qBiCZE",!0)),Tai_Yo:()=>new D(b("g25DeCVJB",!0)),Takri:()=>new D(b("g0lC5BHJ",!0)),Tamil:()=>new D(b("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new D(b("wz6CuCCJ",!0)),Tangut:()=>new D(b("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new D(b("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new D(b("g8BxB",!0)),Thai:()=>new D(b("hwD5BGb",!0)),Tibetan:()=>new D(b("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new D(b("wpL3BIBPA",!0)),Tirhuta:()=>new D(b("gklCnCJJ",!0)),Todhri:()=>new D(b("guhCzB",!0)),Tolong_Siki:()=>new D(b("wtnCrBFJ",!0)),Toto:()=>new D(b("w04De",!0)),Tulu_Tigalari:()=>new D(b("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new D(b("g8gCdCA",!0)),Unknown:()=>new D(b("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new D(b("gopBrJ",!0)),Vithkuqi:()=>new D(b("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new D(b("g24D5BGA",!0)),Warang_Citi:()=>new D(b("glmCyCNA",!0)),Yezidi:()=>new D(b("g0jCpBCCDB",!0)),Yi:()=>new D(b("ggoBskBE2B",!0)),Zanabazar_Square:()=>new D(b("gwmCnC",!0))});static FOLD_CATEGORIES=new yl({L:()=>new D(b("laA",!0)),LC:()=>new D(b("laA",!0)),Ll:()=>new D(b("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new D(b("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new D(b("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new D(b("5cgBgBlgHAB",!1)),Mn:()=>new D(b("5cgBgBlgHAB",!1)),Emoji:()=>new D(b("8mJA",!0)),Extended_Pictographic:()=>new D(b("8mJA",!0)),Lowercase:()=>new D(b("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new D(b("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new D(b("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new yl({Common:()=>new D(b("8cgBgB",!1)),Greek:()=>new D(b("1FwUwU",!1)),Inherited:()=>new D(b("5cgBgBlgHAB",!1))})},nf=null,ae=class mt{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===mt.RUNE_ERROR||e>=mt.MIN_HIGH_SURROGATE&&e<=mt.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=mt.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&mt.is32(e,t)}static isPrint(e){return e<=mt.MAX_LATIN1?e>=32&&e<mt.MAX_ASCII||e>=161&&e!==173:mt.is(Vt.Print,e)}static simpleFold(e){if(Vt.CASE_ORBIT.has(e))return Vt.CASE_ORBIT.get(e);if(e<=mt.MAX_ASCII){let t=K.toLowerCase(e);return t!==e?t:K.toUpperCase(e)}return e}static foldOrbits(){if(nf===null){let e=Array.from(Vt.CASE_ORBIT.keys());for(let i=0;i<=mt.MAX_ASCII;i++)Vt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>mt.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=mt.simpleFold(t[i]);a!==t[i];a=mt.simpleFold(a))s.push(a)}n[t.length]=s.length,nf={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return nf}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=mt.MAX_ASCII&&t<=mt.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=mt.simpleFold(e);n!==e;n=mt.simpleFold(n))if(n===t)return!0;return!1}},su=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},xe=class extends su{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},tu=class extends su{constructor(r){super(r),this.name="RE2JSCompileException"}},qt=class extends su{constructor(r){super(r),this.name="RE2JSGroupException"}},Oy=class extends su{constructor(r){super(r),this.name="RE2JSFlagsException"}},vl=class extends su{constructor(r){super(r),this.name="RE2JSInternalException"}},ff=256,xy=new Uint8Array(ff);for(let r=0;r<ff;r++)xy[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var rf=null,sf=null,z=class Oe{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Oe.typeName(e)}static checkPattern(e){if(!Oe.isString(e))throw new TypeError(`The pattern must be a string, not ${Oe.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Oe.checkInput(e),!Oe.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Oe.isString(e)&&!Oe.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Oe.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Oe.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Oe.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Oe.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Oe.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Oe.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Oe.isString(e))throw new TypeError(`${t} must be a string, not ${Oe.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Oe.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Oe.typeName(e)}`)}static checkFlags(e){let t=It.MULTILINE|It.DOTALL|It.CASE_INSENSITIVE|It.DISABLE_UNICODE_GROUPS|It.LONGEST_MATCH|It.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new Oy("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return K.CODES[0]<=e&&e<=K.CODES[9]||K.CODES.a<=e&&e<=K.CODES.z||K.CODES.A<=e&&e<=K.CODES.Z}static unhex(e){return K.CODES[0]<=e&&e<=K.CODES[9]?e-K.CODES[0]:K.CODES.a<=e&&e<=K.CODES.f?e-K.CODES.a+10:K.CODES.A<=e&&e<=K.CODES.F?e-K.CODES.A+10:-1}static escapeRune(e){let t="";if(ae.isPrint(e))Oe.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case K.CODES['"']:t+='\\"';break;case K.CODES["\\"]:t+="\\\\";break;case K.CODES["	"]:t+="\\t";break;case K.CODES[`
`]:t+="\\n";break;case K.CODES["\r"]:t+="\\r";break;case K.CODES["\b"]:t+="\\b";break;case K.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>ae.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<ff?xy[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Oe.EMPTY_BEGIN_TEXT|Oe.EMPTY_BEGIN_LINE),e===10&&(n|=Oe.EMPTY_BEGIN_LINE),t<0&&(n|=Oe.EMPTY_END_TEXT|Oe.EMPTY_END_LINE),t===10&&(n|=Oe.EMPTY_END_LINE),Oe.isWordRune(e)!==Oe.isWordRune(t)?n|=Oe.EMPTY_WORD_BOUNDARY:n|=Oe.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Oe.checkString(e,"The text to quote"),Oe.toText(e).split("").map(t=>Oe.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>ae.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return rf||(rf=new TextEncoder),rf.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===ae.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===ae.MIN_LOW_SURROGATE?(i=ae.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){sf||(sf=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return sf.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-ae.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(ae.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(ae.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},Ly=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},Hs=class lf{static Encoding=Ly(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===lf.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===lf.Encoding.UTF_16}},ty=class extends Hs{constructor(r=null){super(),this.given=r,this.bytes=z.toBytes(r),this.bytes!==null&&z.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return Hs.Encoding.UTF_8}asCharSequence(){return z.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},wA=class extends Hs{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return Hs.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return z.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Us=class{static utf16(r){return z.checkStringInput(r),new wA(z.toText(r))}static utf8(r){return z.checkInput(r),z.isByteArray(r)?new ty(r):new ty(z.stringToUtf8ByteArray(z.toText(r)))}},Gt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},DA=class ea extends Gt{static RUNE_ERROR_STEP=ae.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),z.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return Gt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return ea.RUNE_ERROR_STEP;if(e+n>this.end)return ea.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return ea.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return ea.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return ea.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:ae.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:ae.RUNE_ERROR}return z.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},IA=class extends Gt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return Gt.EOF();let e=this.charSequence.charCodeAt(r);if(e<ae.MIN_HIGH_SURROGATE||e>ae.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=ae.MIN_LOW_SURROGATE&&t<=ae.MAX_LOW_SURROGATE?(e-ae.MIN_HIGH_SURROGATE)*1024+(t-ae.MIN_LOW_SURROGATE)+ae.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return z.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Fe=class{static fromUTF8(r,e=0,t=r.length,n=t){return new DA(z.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return z.checkStringInput(r),r=z.toText(r),t=t??r.length,new IA(r,e,t,n??t)}},ny=class Fy{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return z.checkString(e,"The text to quote"),e=z.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===K.CODES["\\"]||s===K.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===K.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof Hs?this.resetMatcherInput(t):z.isByteArray(t)?this.resetMatcherInput(Us.utf8(t)):this.resetMatcherInput(Us.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=$.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Hs||(z.isByteArray(e)?e=Us.utf8(e):e=Us.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(z.isString(e)){e=z.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new qt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(z.isString(e)){e=z.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new qt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(z.isString(e)){e=z.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new qt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new qt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new qt(`Group index out of bounds: ${z.describe(e)}`);if(!this.hasMatch)throw new qt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new qt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,$.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,$.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new qt(`start index out of bounds: ${z.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Fe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Fe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,$.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?z.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(z.checkString(e,"The replacement"),e=z.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===K.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new qt("character to be escaped is missing");n=i,i++;continue}if(a===K.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new qt("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(K.CODES[0]<=o&&o<=K.CODES[9]){let c=o-K.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<K.CODES[0]||d>K.CODES[9]||c*10+d-K.CODES[0]>this.patternGroupCount)break;c=c*10+d-K.CODES[0]}if(c>this.patternGroupCount)throw new qt(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===K.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==K.CODES["}"];)c++;if(c>=s)throw new qt("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new qt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===K.CODES.$)s+="$",i+=2;else if(c===K.CODES["&"])s+=this.group(0),i+=2;else if(c===K.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===K.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let m=this.group(h);m!==null&&(s+=m)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===K.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){z.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":z.toText(e),o=null;if(i){if(this.groupCount()>=Fy.MAX_REPLACER_ARGS)throw new qt("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},G=class Ct{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return Ct.RUNE<=e&&e<=Ct.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=z.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&$.FOLD_CASE)!==0?ae.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&$.FOLD_CASE)!==0?ae.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case Ct.ALT:return`alt -> ${this.out}, ${this.arg}`;case Ct.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Ct.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Ct.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Ct.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Ct.FAIL:return"fail";case Ct.NOP:return`nop -> ${this.out}`;case Ct.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Ct.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Ct.RUNE:return this.runes===null?"rune <null>":["rune ",Ct.escapeRunes(this.runes),(this.arg&$.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case Ct.RUNE1:return`rune1 ${Ct.escapeRunes(this.runes)} -> ${this.out}`;case Ct.RUNE_ANY:return`any -> ${this.out}`;case Ct.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},ry=class My{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,My.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},TA=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Vy=class hf{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new hf;return t.prog=e.prog,t.re2=e,t.q0=new ry(t.prog.numInst()),t.q1=new ry(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?z.emptyInts():z.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===z.EMPTY_ALL||(n===$.ANCHOR_START||n===$.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,m=this.q1,I=e.step(c),g=I>>3,N=I&7,O=-1,J=0;I!==Gt.EOF()&&(I=e.step(c+N),O=I>>3,J=I&7);let ne=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,ne):this.spawnLookbehinds(d,c,ne));;){if(d.mainThreads===0){if((i&z.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==$.UNANCHORED&&c>o||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&O!==this.re2.prefixRune&&e.canCheckPrefix()){let De=e.index(this.re2,c);if(De<0)break;c+=De,I=e.step(c),g=I>>3,N=I&7,I=e.step(c+N),O=I>>3,J=I&7,ne=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===o||n===$.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,ne)));let Y=c+N;if(ne=e.context(Y),this.step(d,m,c,Y,g,ne,n,c===e.endPos()),N===0||this.ncap===0&&this.matched)break;c+=N,g=O,N=J,g!==-1&&(I=e.step(c+N),O=I>>3,J=I&7);let oe=d;d=m,m=oe}return d.clear(),m.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===z.EMPTY_ALL)return[];if((n===$.ANCHOR_START||n===$.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,m=-1,I=0;l!==Gt.EOF()&&(l=e.step(i+d),m=l>>3,I=l&7);let g=i===0?z.emptyOpContext(-1,h):e.context(i),N=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,g);!(o.mainThreads===0&&((s&z.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===$.ANCHOR_START||n===$.ANCHOR_BOTH)&&i!==0));){(i===0||n===$.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,g);let O=i+d;g=e.context(O);for(let ne=0;ne<o.size;ne++){let Y=o.densePcs[ne],oe=this.prog.inst[Y];if(oe.op!==G.MATCH&&!G.isRuneOp(oe.op))continue;let De=o.threadOf[ne]*this.ncap,ge=!1;switch(oe.op){case G.MATCH:if(n===$.ANCHOR_BOTH&&i!==e.endPos())break;N.add(oe.arg);break;case G.RUNE:ge=oe.matchRune(h);break;case G.RUNE1:ge=h===oe.runes[0];break;case G.RUNE_ANY:ge=!0;break;case G.RUNE_ANY_NOT_NL:ge=h!==10;break;default:continue}ge&&this.add(c,oe.out,O,o.denseCaps,De,g)}if(o.clear(),d===0)break;i+=d,h=m,d=I,h!==-1&&(l=e.step(i+d),m=l>>3,I=l&7);let J=o;o=c,c=J}return c.clear(),Array.from(N).sort((O,J)=>O-J)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],m=this.prog.inst[d];if(m.op!==G.MATCH&&!G.isRuneOp(m.op))continue;let I=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[I])continue;let g=!1;switch(m.op){case G.MATCH:if(o===$.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[I+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,I)),l||(e.size=0),this.matched=!0;break;case G.RUNE:g=m.matchRune(i);break;case G.RUNE1:g=i===m.runes[0];break;case G.RUNE_ANY:g=!0;break;case G.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,m.out,s,e.denseCaps,I,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&G.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>hf.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case G.FAIL:t=0;break;case G.ALT:case G.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case G.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case G.NOP:t=d.out;break;case G.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case G.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case G.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case G.MATCH:case G.RUNE:case G.RUNE1:case G.RUNE_ANY:case G.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let m=e.threads*this.ncap;e.threadOf[h]=e.threads++,m+this.ncap>e.denseCaps.length&&e.growCaps(m+this.ncap),this.copyCaps(e.denseCaps,m,s,i)}t=0;break;default:throw new vl("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},bA=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},sy=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},iy=(r,e,t,n)=>r.flag===t&&sy(r.nfaStates,e)&&sy(r.matchIDs,n),af=[],eu=-1,wl=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&pf.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},pf=class Et{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===G.LB_WRITE||s===G.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case G.RUNE:case G.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&$.FOLD_CASE)!==0)for(let a=ae.simpleFold(i.runes[0]);a!==i.runes[0];a=ae.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case G.RUNE_ANY_NOT_NL:t(10,10);break;case G.EMPTY_WIDTH:(i.arg&(z.EMPTY_BEGIN_LINE|z.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(z.EMPTY_WORD_BOUNDARY|z.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(ae.MAX_LATIN1+1);for(let s=0;s<=ae.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=ae.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case G.ALT:case G.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case G.NOP:case G.CAPTURE:s.push(o.out);break;case G.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=bA(e,t,n),i=this.stateCache.get(s);if(i instanceof wl){if(iy(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(iy(i[c],e,t,n))return i[c]}let a=Et.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new wl(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof wl?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:Et.ARRAY_OVERHEAD+Et.ELEMENT_SIZE*t.length;return Et.STATE_OVERHEAD+Et.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof wl?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&Et.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=Et.FLAG_MATCH),i|=s.needflags<<Et.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=Et.TABLE_OVERHEAD+Et.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===$.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===$.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let ne=i[t];if(ne!==null)return ne}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>Et.FLAG_NEED_SHIFT,o=e.flag&Et.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=z.EMPTY_END_LINE,l|=z.EMPTY_BEGIN_LINE),n===eu&&(c|=z.EMPTY_END_LINE|z.EMPTY_END_TEXT);let h=(e.flag&Et.FLAG_LAST_WORD)!==0,d=n!==eu&&z.isWordRune(n);c|=d===h?z.EMPTY_NO_WORD_BOUNDARY:z.EMPTY_WORD_BOUNDARY;let m=e.nfaStates;(c&~o&a)!==0&&(m=this.closure(m,c).pcs);let I=[],g=!1,N=af;for(let ne=0;ne<m.length;ne++){let Y=this.prog.getInst(m[ne]);Y.op===G.MATCH?(g||(g=!0,N=[]),N.push(Y.arg)):n!==eu&&G.isRuneOp(Y.op)&&Y.matchRune(n)&&I.push(Y.out)}N.length>1&&N.sort((ne,Y)=>ne-Y),s===$.UNANCHORED&&n!==eu&&I.push(this.prog.start);let O=l;g&&(O|=Et.FLAG_MATCH),d&&(O|=Et.FLAG_LAST_WORD);let J=this.makeState(I,O,N);return J===null?null:(i[t]=J,J)}start(e,t){let n=e.context(t),s;if((n&z.EMPTY_BEGIN_TEXT)!==0)s=z.EMPTY_BEGIN_TEXT|z.EMPTY_BEGIN_LINE;else if((n&z.EMPTY_BEGIN_LINE)!==0)s=z.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&z.isWordRune(a>>3);s=(n&z.EMPTY_WORD_BOUNDARY)!==0!==o?Et.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,af),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,af),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<Et.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===$.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),m=d>>3,I=d&7;if(I===0)break;let g=m<=ae.MAX_LATIN1?o[m]:this.runeClass(m),N=c&&s.next!==null?s.next[g]:null;if(N===null&&(N=this.stepOrReset(s,g,m,n,h,l),N===null))return null;if(s=N,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=I}return s=this.stepOrReset(s,this.numClasses,eu,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===$.ANCHOR_START||n===$.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==$.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===$.ANCHOR_START||n===$.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==$.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},vA=32,AA=500,of=256,SA=262144,RA=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(of),this.jobArg=new Uint8Array(of),this.jobPos=new Int32Array(of),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+vA-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==G.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case G.FAIL:break;case G.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case G.ALT_MATCH:{let d=r.prog.getInst(h.out);if(G.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case G.RUNE:{let d=e.step(c);if(d===Gt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case G.RUNE1:{let d=e.step(c);if(d===Gt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case G.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===Gt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case G.RUNE_ANY:{let d=e.step(c);if(d===Gt.EOF())break;c+=d&7,a=h.out;continue}case G.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case G.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case G.NOP:a=h.out;continue;case G.MATCH:{if(s===$.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case G.LB_WRITE:case G.LB_CHECK:throw new vl("Backtracker cannot evaluate Lookbehind instructions");default:throw new vl("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Dl=[],Il=class Gy{static shouldBacktrack(e){return e.numInst()<=AA}static maxBitStateLen(e){return Gy.shouldBacktrack(e)?Math.floor(SA/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===z.EMPTY_ALL||(s===$.ANCHOR_START||s===$.ANCHOR_BOTH)&&n!==0||(a&z.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=Dl.length>0?Dl.pop():new RA,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&z.EMPTY_BEGIN_TEXT)!==0||s!==$.UNANCHORED)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let I=t.index(e,n);if(I<0)break;n+=I}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let m=t.step(n);d=m===Gt.EOF()?0:m&7}}if(!l)return Dl.push(o),null;let h=i===0?[]:z.toArray(o.matchcap.subarray(0,i));return Dl.push(o),h}},ay=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},PA=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,d=-1,m=I=>{let g=I?r:e,N=I?a:o,O=I?t:n;return d>0&&g[N]<=c[d]?!1:(c.push(g[N],g[N+1]),I?a+=2:o+=2,d+=2,l.push(O),!0)};for(;a<s||o<i;)if(o>=i?h=m(!0):a>=s||e[o]<r[a]?h=m(!1):h=m(!0),!h)return null;return{merged:c,next:l}},NA=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new G(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},kA=r=>{let e=new NA(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==G.ALT&&n.op!==G.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==G.ALT&&a.op!==G.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==G.ALT&&a.op!==G.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===G.ALT||o.op===G.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},OA=r=>{let e=new ay(r.inst.length),t=new ay(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=Bf.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case G.ALT:case G.ALT_MATCH:{let d=s[h.out],m=s[h.arg];if(d&&m)return!1;if(m){let O=h.out;h.out=h.arg,h.arg=O;let J=d;d=m,m=J}d&&(s[l]=!0,h.op=G.ALT_MATCH);let I=n[h.out]||[],g=n[h.arg]||[];if(!a(I.length+g.length))return!1;let N=PA(I,g,h.out,h.arg);if(!N)return!1;n[l]=new Int32Array(N.merged),h.next=new Uint32Array(N.next);break}case G.CAPTURE:case G.EMPTY_WIDTH:case G.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case G.MATCH:case G.FAIL:s[l]=h.op===G.MATCH;break;case G.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&$.FOLD_CASE)!==0){let m=h.runes[0];d.push(m,m);for(let I=ae.simpleFold(m);I!==m;I=ae.simpleFold(I))d.push(I,I);if(d.sort((I,g)=>I-g),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let m=0;m<h.runes.length;m++)d.push(h.runes[m])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=G.RUNE;break}case G.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&$.FOLD_CASE)!==0){let m=h.runes[0];d.push(m,m);for(let I=ae.simpleFold(m);I!==m;I=ae.simpleFold(I))d.push(I,I);d.sort((I,g)=>I-g)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=G.RUNE;break}case G.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,ae.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case G.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,ae.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let m=h.length-1,I=h[m],g=r.inst[I];if(d[m]===0){if(t.contains(I)){h.pop(),d.pop();continue}t.insert(I)}let N=0;switch(g.op){case G.ALT:case G.ALT_MATCH:N=2;break;case G.CAPTURE:case G.EMPTY_WIDTH:case G.NOP:N=1}if(d[m]<N){h.push(d[m]===0?g.out:g.arg),d[m]++,d.push(0);continue}if(h.pop(),d.pop(),!o(I))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},xA=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case G.ALT:case G.ALT_MATCH:case G.RUNE:break;case G.CAPTURE:case G.EMPTY_WIDTH:case G.NOP:case G.MATCH:case G.FAIL:r.inst[t].next=null;break;case G.RUNE1:case G.RUNE_ANY:case G.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},Bf=class df{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=df.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==G.EMPTY_WIDTH||(t.arg&z.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===G.ALT||e.inst[i].op===G.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case G.ALT:case G.ALT_MATCH:if(o===G.MATCH||e.inst[a.arg].op===G.MATCH)return null;break;case G.EMPTY_WIDTH:if(o===G.MATCH){if((a.arg&z.EMPTY_END_TEXT)===z.EMPTY_END_TEXT)continue;return null}break;default:if(o===G.MATCH&&n)return null}}let s=kA(e);return s=OA(s),s!==null&&xA(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===G.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,m=Gt.EOF(),I=-1,g=0;l!==Gt.EOF()&&(m=t.step(n+d),m!==Gt.EOF()&&(I=m>>3,g=m&7));let N=t.context(n),O=a.start,J;for(;;){switch(J=a.inst[O],O=J.out,J.op){case G.MATCH:return s===$.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:z.toArray(o));case G.RUNE:if(!J.matchRune(h))return null;break;case G.RUNE1:if(h!==J.runes[0])return null;break;case G.RUNE_ANY:break;case G.RUNE_ANY_NOT_NL:if(h===10)return null;break;case G.ALT:case G.ALT_MATCH:O=df.next(J,h);continue;case G.FAIL:return null;case G.NOP:continue;case G.EMPTY_WIDTH:if((J.arg&~N)!==0)return null;continue;case G.CAPTURE:J.arg<o.length&&(o[J.arg]=n);continue;default:throw new vl("bad inst")}if(d===0)break;n+=d,N=I===-1?t.context(n):z.emptyOpContext(h,I),h=I,d=g,h!==-1&&(m=t.step(n+d),m!==Gt.EOF()?(I=m>>3,g=m&7):(I=-1,g=0))}return c?i===0?[]:z.toArray(o):null}},P=class Be{static Op=Ly(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=Be.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===K.CODES["-"]?"\\":""}static fromRegexp(e){let t=new Be(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=Be.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=Be.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case Be.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case Be.Op.EMPTY_MATCH:e+="(?:)";break;case Be.Op.STAR:case Be.Op.PLUS:case Be.Op.QUEST:case Be.Op.REPEAT:{let t=this.subs[0];switch(t.op>Be.Op.CAPTURE||t.op===Be.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case Be.Op.STAR:e+="*";break;case Be.Op.PLUS:e+="+";break;case Be.Op.QUEST:e+="?";break;case Be.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&$.NON_GREEDY)!==0&&(e+="?");break}case Be.Op.CONCAT:for(let t of this.subs)t.op===Be.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case Be.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case Be.Op.LITERAL:(this.flags&$.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=z.escapeRune(t);(this.flags&$.FOLD_CASE)!==0&&(e+=")");break;case Be.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case Be.Op.ANY_CHAR:e+="(?s:.)";break;case Be.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case Be.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case Be.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==Be.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case Be.Op.BEGIN_TEXT:e+="\\A";break;case Be.Op.END_TEXT:(this.flags&$.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case Be.Op.BEGIN_LINE:e+="^";break;case Be.Op.END_LINE:e+="$";break;case Be.Op.WORD_BOUNDARY:e+="\\b";break;case Be.Op.NO_WORD_BOUNDARY:e+="\\B";break;case Be.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===ae.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=Be.quoteIfHyphen(n),e+=z.escapeRune(n),n!==s&&(e+="-",e+=Be.quoteIfHyphen(s),e+=z.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=Be.quoteIfHyphen(n),e+=z.escapeRune(n),n!==s&&(e+="-",e+=Be.quoteIfHyphen(s),e+=z.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===Be.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!Be.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<Be.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case Be.Op.ALTERNATE:case Be.Op.CONCAT:return e.subs.length;case Be.Op.STAR:case Be.Op.PLUS:case Be.Op.QUEST:case Be.Op.REPEAT:case Be.Op.CAPTURE:case Be.Op.PLB:case Be.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof Be)||e.op!==t.op)return!1;switch(e.op){case Be.Op.END_TEXT:if((e.flags&$.WAS_DOLLAR)!==(t.flags&$.WAS_DOLLAR))return!1;break;case Be.Op.LITERAL:case Be.Op.CHAR_CLASS:if((e.flags&$.FOLD_CASE)!==(t.flags&$.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case Be.Op.ALTERNATE:case Be.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case Be.Op.STAR:case Be.Op.PLUS:case Be.Op.QUEST:if((e.flags&$.NON_GREEDY)!==(t.flags&$.NON_GREEDY))return!1;break;case Be.Op.REPEAT:if((e.flags&$.NON_GREEDY)!==(t.flags&$.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case Be.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case Be.Op.PLB:case Be.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},gf=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},oy=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let g of r){let N=0;for(let O=0;O<g.length;O++){let J=N*e+g[O],ne=t.get(J);ne===void 0&&(ne=n.length,t.set(J,ne),n.push(N),s.push(g[O]),i.push(i[N]+1),a.push(0)),N=ne}a[N]=1}let o=n.length,c=new Int32Array(o-1);for(let g=1;g<o;g++)c[g-1]=g;c.sort((g,N)=>n[g]-n[N]||s[g]-s[N]);let l=new Int32Array(o+1);for(let g=1;g<o;g++)l[n[g]+1]++;for(let g=0;g<o;g++)l[g+1]+=l[g];let h=new Int32Array(o-1);for(let g=0;g<c.length;g++)h[g]=s[c[g]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(o);for(let g=0;g<o;g++)d[g]=g;d.sort((g,N)=>i[g]-i[N]);let m=new Int32Array(o),I=Uint8Array.from(a);for(let g=1;g<o;g++){let N=d[g],O=n[N];if(O!==0){let J=m[O],ne=this.next(J,s[N]);for(;ne<0&&J!==0;)J=m[J],ne=this.next(J,s[N]);m[N]=ne>=0?ne:0}I[N]|=I[m[N]]}this.fail=m,this.match=I,this.maxLength=i.reduce((g,N)=>Math.max(g,N),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},LA=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},Te=class ta{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===ta.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new oy(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new oy(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case ta.Type.NONE:return!0;case ta.Type.EXACT:return this.occursFrom(e,t,n);case ta.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case ta.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},FA=class na{static build(e){if(!e)return new Te(Te.Type.NONE);let t=gf.walk(e,na.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===Te.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>na.leaf(e),enter:e=>na.enter(e),child:(e,t,n)=>na.child(e,t,n),leave:(e,t)=>na.leave(e,t)};static leaf(e){if(e.op!==P.Op.LITERAL)return new Te(Te.Type.NONE);if(e.runes.length===0||(e.flags&$.FOLD_CASE)!==0)return new Te(Te.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(ae.isUnsearchable(e.runes[s]))return new Te(Te.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new Te(Te.Type.EXACT);return n.str=t,n.bytes=z.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case P.Op.CAPTURE:case P.Op.PLUS:return{result:void 0,subs:null,sub:null};case P.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new Te(Te.Type.NONE)};case P.Op.CONCAT:return{result:void 0,pf:new Te(Te.Type.AND),subs:[]};case P.Op.ALTERNATE:return{result:void 0,pf:new Te(Te.Type.OR),subs:[]};default:return{result:new Te(Te.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===Te.Type.AND){if(n.type===Te.Type.NONE)return;if(n.type===Te.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===Te.Type.NONE){t.result=new Te(Te.Type.NONE);return}if(n.type===Te.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===Te.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===Te.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>Te.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new Te(Te.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new Te(Te.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==Te.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>Te.MAX_AC_UNITS?new Te(Te.Type.NONE):(n.allExact=!0,n.cost=1,n):o>Te.MAX_SCANS?new Te(Te.Type.NONE):(n.cost=o,n)}},on=class{constructor(r=0,e=0){this.head=r,this.tail=e}},MA=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new G(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case G.ALT:case G.ALT_MATCH:e.push(n.out,n.arg);break;case G.MATCH:case G.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===G.NOP||e.op===G.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!G.isRuneOp(e.op)||e.runes.length!==1)return[e.op===G.MATCH,r];for(;G.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&$.FOLD_CASE)===0&&!ae.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===G.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case G.EMPTY_WIDTH:r|=t.arg;break;case G.FAIL:return-1;case G.CAPTURE:case G.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new on(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Re=class{constructor(r,e){this.sign=r,this.cls=e}},uy=[48,57],cy=[9,10,12,13,32,32],ly=[48,57,65,90,95,95,97,122],hy=new Map([["\\d",new Re(1,uy)],["\\D",new Re(-1,uy)],["\\s",new Re(1,cy)],["\\S",new Re(-1,cy)],["\\w",new Re(1,ly)],["\\W",new Re(-1,ly)]]),By=[48,57,65,90,97,122],dy=[65,90,97,122],fy=[0,127],py=[9,9,32,32],gy=[0,31,127,127],my=[48,57],Cy=[33,126],Ey=[97,122],_y=[32,126],yy=[33,47,58,64,91,96,123,126],wy=[9,13,32,32],Dy=[65,90],Iy=[48,57,65,90,95,95,97,122],Ty=[48,57,65,70,97,102],by=new Map([["[:alnum:]",new Re(1,By)],["[:^alnum:]",new Re(-1,By)],["[:alpha:]",new Re(1,dy)],["[:^alpha:]",new Re(-1,dy)],["[:ascii:]",new Re(1,fy)],["[:^ascii:]",new Re(-1,fy)],["[:blank:]",new Re(1,py)],["[:^blank:]",new Re(-1,py)],["[:cntrl:]",new Re(1,gy)],["[:^cntrl:]",new Re(-1,gy)],["[:digit:]",new Re(1,my)],["[:^digit:]",new Re(-1,my)],["[:graph:]",new Re(1,Cy)],["[:^graph:]",new Re(-1,Cy)],["[:lower:]",new Re(1,Ey)],["[:^lower:]",new Re(-1,Ey)],["[:print:]",new Re(1,_y)],["[:^print:]",new Re(-1,_y)],["[:punct:]",new Re(1,yy)],["[:^punct:]",new Re(-1,yy)],["[:space:]",new Re(1,wy)],["[:^space:]",new Re(-1,wy)],["[:upper:]",new Re(1,Dy)],["[:^upper:]",new Re(-1,Dy)],["[:word:]",new Re(1,Iy)],["[:^word:]",new Re(-1,Iy)],["[:xdigit:]",new Re(1,Ty)],["[:^xdigit:]",new Re(-1,Ty)]]),vy=new WeakMap,kr=class Ms{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=z.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=vy.get(e)??Math.max(Ms.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),vy.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Ms.isClean(this.r,this.len))return this;Ms.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&$.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Ms.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=ae.MIN_FOLD&&t>=ae.MAX_FOLD)return this.appendRange(e,t);if(t<ae.MIN_FOLD||e>ae.MAX_FOLD)return this.appendRange(e,t);e<ae.MIN_FOLD&&(this.appendRange(e,ae.MIN_FOLD-1),e=ae.MIN_FOLD),t>ae.MAX_FOLD&&(this.appendRange(ae.MAX_FOLD+1,t),t=ae.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=ae.foldOrbits(),a=0,o=n.length;for(;a<o;){let c=a+o>>>1;n[c]<e?a=c+1:o=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=ae.MAX_RUNE&&this.appendRange(t,ae.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=ae.MAX_RUNE&&this.appendRange(t,ae.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=ae.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=ae.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Ms().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Ms.charClassToString(this.r,this.len)}},VA=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=z.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Al=class le{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new D(new Uint32Array([0,ae.MAX_RUNE,1]));static ASCII_TABLE=new D(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new D(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:le.ANY_TABLE,fold:le.ANY_TABLE,sign:1}:e==="Ascii"?{tab:le.ASCII_TABLE,fold:le.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Vt.CATEGORIES.get("Cn"),fold:Vt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Vt.CATEGORIES.get("LC"),fold:Vt.FOLD_CATEGORIES.get("LC"),sign:1}:Vt.CATEGORIES.has(e)?{tab:Vt.CATEGORIES.get(e),fold:Vt.FOLD_CATEGORIES.get(e),sign:1}:Vt.SCRIPTS.has(e)?{tab:Vt.SCRIPTS.get(e),fold:Vt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<ae.MIN_FOLD||e>ae.MAX_FOLD)return e;let t=e,n=e;for(e=ae.simpleFold(e);e!==n;e=ae.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===P.Op.EMPTY_MATCH)return null;if(e.op===P.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===P.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new P(P.Op.LITERAL);return n.flags=t,n.runes=z.stringToRunes(e),n}static parse(e,t){return new le(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=le.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=le.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new xe(le.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&ae.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==K.CODES._&&!z.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=K.CODES[0]&&e.peek()<=K.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===K.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===P.Op.LITERAL&&e.runes.length===1||e.op===P.Op.CHAR_CLASS||e.op===P.Op.ANY_CHAR_NOT_NL||e.op===P.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case P.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case P.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case P.Op.ANY_CHAR_NOT_NL:return t!==K.CODES[`
`];case P.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case P.Op.ANY_CHAR:break;case P.Op.ANY_CHAR_NOT_NL:le.matchRune(t,K.CODES[`
`])&&(e.op=P.Op.ANY_CHAR);break;case P.Op.CHAR_CLASS:{let n=new kr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===P.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case P.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=P.Op.CHAR_CLASS,e.runes=new kr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new xe(le.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case K.CODES[1]:case K.CODES[2]:case K.CODES[3]:case K.CODES[4]:case K.CODES[5]:case K.CODES[6]:case K.CODES[7]:if(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7])break;case K.CODES[0]:{let s=n-K.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<K.CODES[0]||e.peek()>K.CODES[7]);i++)s=s*8+e.peek()-K.CODES[0],e.skip(1);return s}case K.CODES.x:{if(!e.more())break;if(n=e.pop(),n===K.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===K.CODES["}"])break;let c=z.unhex(n);if(c<0||(o=o*16+c,o>ae.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=z.unhex(n);if(!e.more())break;n=e.pop();let i=z.unhex(n);if(s<0||i<0)break;return s*16+i}case K.CODES.a:return K.CODES["\x07"];case K.CODES.f:return K.CODES["\f"];case K.CODES.n:return K.CODES[`
`];case K.CODES.r:return K.CODES["\r"];case K.CODES.t:return K.CODES["	"];case K.CODES.v:return K.CODES["\v"];default:if(n<=ae.MAX_ASCII&&!z.isalnum(n))return n}throw new xe(le.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new xe(le.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?le.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===P.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new P(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>le.MAX_RUNES)throw new xe(le.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>le.MAX_SIZE)throw new xe(le.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===P.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(le.MAX_SIZE/this.repeats)?this.repeats=le.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(le.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,le.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case P.Op.LITERAL:n=e.runes.length;break;case P.Op.PLB:case P.Op.NLB:n=4+t.get(e.subs[0]);break;case P.Op.CAPTURE:case P.Op.STAR:n=2+t.get(e.subs[0]);break;case P.Op.PLUS:case P.Op.QUEST:n=1+t.get(e.subs[0]);break;case P.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case P.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case P.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>le.MAX_HEIGHT)throw new xe(le.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<le.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!P.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===P.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~$.FOLD_CASE))return null;e.op=P.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~$.FOLD_CASE}else if(e.op===P.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&ae.simpleFold(e.runes[0])===e.runes[2]&&ae.simpleFold(e.runes[2])===e.runes[0]||e.op===P.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&ae.simpleFold(e.runes[0])===e.runes[1]&&ae.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|$.FOLD_CASE))return null;e.op=P.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|$.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==P.Op.LITERAL||i.op!==P.Op.LITERAL||(s.flags&$.FOLD_CASE)!==(i.flags&$.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(P.Op.LITERAL);return n.flags=t,(t&$.FOLD_CASE)!==0&&(e=le.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=le.MAX_GROUP_DEPTH)throw new xe(le.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(P.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&$.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=$.NON_GREEDY),a!==-1))throw new xe(le.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new xe(le.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(P.isPseudoOp(l.op))throw new xe(le.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===P.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new xe(le.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===P.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(P.Op.EMPTY_MATCH)):this.repush(this.collapse(e,P.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(P.Op.NO_MATCH)):this.repush(this.collapse(e,P.Op.ALTERNATE))}cleanAlt(e){e.op===P.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!kr.isClean(e.runes,e.runes.length))&&(e.runes=new kr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ae.MAX_RUNE?(e.runes=new Int32Array(0),e.op=P.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===ae.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=P.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===P.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===P.Op.CONCAT&&this.size!==null,s=t===P.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let d of e)o+=d.op===t?d.subs.length:1;let c=new Array(o).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let m=0;m<d.subs.length;m++)c[l++]=d.subs[m];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=le.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=le.MAX_HEIGHT)throw new xe(le.ERR_NESTING_DEPTH);let l=this.hoist(s,P.Op.ALTERNATE);n=le.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=le.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(P.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===P.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===P.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&$.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(P.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=le.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(le.isCharClass(e.first)||e.first.op===P.Op.REPEAT&&e.first.min===e.first.max&&le.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&le.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)le.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===P.Op.EMPTY_MATCH&&e[s+1].op===P.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===P.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===P.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=P.Op.EMPTY_MATCH,e.subs=P.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===P.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=P.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===P.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=P.Op.EMPTY_MATCH,e.subs=P.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(P.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&$.LITERAL)!==0)return le.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new VA(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case K.CODES["("]:if((this.flags&$.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&$.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case K.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case K.CODES[")"]:this.parseRightParen(),s.skip(1);break;case K.CODES["^"]:(this.flags&$.ONE_LINE)!==0?this.op(P.Op.BEGIN_TEXT):this.op(P.Op.BEGIN_LINE),s.skip(1);break;case K.CODES.$:(this.flags&$.ONE_LINE)!==0?this.op(P.Op.END_TEXT).flags|=$.WAS_DOLLAR:this.op(P.Op.END_LINE),s.skip(1);break;case K.CODES["."]:(this.flags&$.DOT_NL)!==0?this.op(P.Op.ANY_CHAR):this.op(P.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case K.CODES["["]:this.parseClass(s);break;case K.CODES["*"]:case K.CODES["+"]:case K.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case K.CODES["*"]:a=P.Op.STAR;break;case K.CODES["+"]:a=P.Op.PLUS;break;case K.CODES["?"]:a=P.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case K.CODES["{"]:{let a=s.pos(),o=le.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&ae.MAX_BMP)<<16>>16,this.repeat(P.Op.REPEAT,t,n,i,s,e);break}case K.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&$.PERL_X)!==0&&s.more())switch(s.pop()){case K.CODES.A:this.op(P.Op.BEGIN_TEXT);break e;case K.CODES.b:this.op(P.Op.WORD_BOUNDARY);break e;case K.CODES.B:this.op(P.Op.NO_WORD_BOUNDARY);break e;case K.CODES.C:throw new xe(le.ERR_INVALID_ESCAPE,"\\C");case K.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let m=l.codePointAt(d);this.literal(m),d+=z.charCount(m)}break e}case K.CODES.z:this.op(P.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(P.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new kr;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new kr;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(le.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new xe(le.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new xe(le.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!le.isValidCaptureName(l))throw new xe(le.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new xe(le.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case K.CODES.i:s|=$.FOLD_CASE,a=!0;break;case K.CODES.m:s&=~$.ONE_LINE,a=!0;break;case K.CODES.s:s|=$.DOT_NL,a=!0;break;case K.CODES.U:s|=$.NON_GREEDY,a=!0;break;case K.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case K.CODES[":"]:case K.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===K.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new xe(le.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(P.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===P.Op.VERTICAL_BAR&&le.isCharClass(this.stack[e-1])&&le.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return le.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===P.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new xe(le.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==P.Op.LEFT_PAREN)throw new xe(le.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(le.hasCapture(e))throw new xe(le.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=P.Op.PLB:t.op=P.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=P.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&$.PERL_X)===0||!e.more()||e.pop()!==K.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=hy.has(s)?hy.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&$.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=by.has(i)?by.get(i):null;if(a===null)throw new xe(le.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&$.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&$.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===K.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new xe(le.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==K.CODES["{"])a=z.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new xe(le.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===K.CODES["^"]&&(s=0-s,a=a.substring(1));let o=le.unicodeTable(a);if(o===null)throw new xe(le.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&$.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new kr().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(P.Op.CHAR_CLASS);n.flags=this.flags;let s=new kr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&$.CLASS_NL)===0&&s.appendRange(K.CODES[`
`],K.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==K.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&$.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new xe(le.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=le.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=le.parseClassChar(e,t),l<c)throw new xe(le.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&$.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},GA=new Int32Array([0,K.CODES[`
`]-1,K.CODES[`
`]+1,ae.MAX_RUNE]),Ay=new Int32Array([0,ae.MAX_RUNE]),Tl=class{constructor(r=0,e=new on,t=!1){this.i=r,this.out=e,this.nullable=t}},Uy=class nu{static FIXED_INSTS=2;static compileRegexp(e){let t=new nu,n=t.compile(e);return t.prog.patch(n.out,t.newInst(G.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new nu;if(e.length===0)return t.prog.start=t.newInst(G.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(G.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(G.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new MA,this.maxInst=Al.MAX_SIZE+nu.FIXED_INSTS,this.newInst(G.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new tu(`${Al.ERR_LARGE}: the program needs more than ${this.maxInst-nu.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Tl(this.prog.numInst()-1,new on,!0)}nop(){let e=this.newInst(G.NOP);return e.out=new on(e.i<<1,e.i<<1),e}fail(){return new Tl}cap(e){let t=this.newInst(G.CAPTURE);return t.out=new on(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Tl(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(G.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(G.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new on(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new on(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(G.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new on(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new on(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Tl(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(G.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new on(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(G.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=$.FOLD_CASE,(e.length!==1||ae.simpleFold(e[0])===e[0])&&(t&=~$.FOLD_CASE),s.arg=t,n.out=new on(n.i<<1,n.i<<1),(t&$.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=G.RUNE1:e.length===2&&e[0]===0&&e[1]===ae.MAX_RUNE?s.op=G.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===K.CODES[`
`]-1&&e[2]===K.CODES[`
`]+1&&e[3]===ae.MAX_RUNE&&(s.op=G.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(G.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(Ay,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(G.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new on(c.i<<1,c.i<<1),c}compile(e){return gf.walk(e,this.walker)}leaf(e){switch(e.op){case P.Op.NO_MATCH:return this.fail();case P.Op.EMPTY_MATCH:return this.nop();case P.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case P.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case P.Op.ANY_CHAR_NOT_NL:return this.rune(GA,0);case P.Op.ANY_CHAR:return this.rune(Ay,0);case P.Op.BEGIN_LINE:return this.empty(z.EMPTY_BEGIN_LINE);case P.Op.END_LINE:return this.empty(z.EMPTY_END_LINE);case P.Op.BEGIN_TEXT:return this.empty(z.EMPTY_BEGIN_TEXT);case P.Op.END_TEXT:return this.empty(z.EMPTY_END_TEXT);case P.Op.WORD_BOUNDARY:return this.empty(z.EMPTY_WORD_BOUNDARY);case P.Op.NO_WORD_BOUNDARY:return this.empty(z.EMPTY_NO_WORD_BOUNDARY);case P.Op.CONCAT:case P.Op.ALTERNATE:return this.nop();default:throw new tu("regexp: unhandled case in compile")}}enter(e){switch(e.op){case P.Op.PLB:case P.Op.NLB:case P.Op.STAR:case P.Op.PLUS:case P.Op.QUEST:return{result:void 0,sub:null};case P.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case P.Op.CONCAT:case P.Op.ALTERNATE:return{result:void 0,f:null};default:throw new tu("regexp: unhandled case in compile")}}child(e,t,n){e.op===P.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===P.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case P.Op.PLB:case P.Op.NLB:return this.lookBehind(t.sub,e.lb);case P.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case P.Op.STAR:return this.star(t.sub,(e.flags&$.NON_GREEDY)!==0);case P.Op.PLUS:return this.plus(t.sub,(e.flags&$.NON_GREEDY)!==0);case P.Op.QUEST:return this.quest(t.sub,(e.flags&$.NON_GREEDY)!==0);case P.Op.CONCAT:case P.Op.ALTERNATE:return t.f;default:throw new tu("regexp: unhandled case in compile")}}},Hy=class kt{static simplify(e){return e===null?null:gf.walk(e,kt.WALKER)}static WALKER={leaf:e=>kt.leaf(e),enter:e=>kt.enter(e),child:(e,t,n,s)=>kt.child(e,t,n,s),leave:(e,t)=>kt.leave(e,t)};static leaf(e){if(e.op===P.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new P(P.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ae.MAX_RUNE)return new P(P.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===K.CODES[`
`]-1&&e.runes[2]===K.CODES[`
`]+1&&e.runes[3]===ae.MAX_RUNE)return new P(P.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case P.Op.PLB:case P.Op.NLB:case P.Op.CAPTURE:case P.Op.STAR:case P.Op.PLUS:case P.Op.QUEST:return{result:void 0,subs:null,sub:null};case P.Op.CONCAT:case P.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case P.Op.REPEAT:return e.min===0&&e.max===0?{result:new P(P.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===P.Op.CONCAT){if(n.op===P.Op.NO_MATCH){t.result=new P(P.Op.NO_MATCH);return}if(n.op===P.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===P.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===P.Op.NO_MATCH){t.changed=!0;return}if(n.op===P.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case P.Op.PLB:case P.Op.NLB:case P.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=P.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case P.Op.CONCAT:case P.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new P(e.op===P.Op.CONCAT?P.Op.EMPTY_MATCH:P.Op.NO_MATCH);if(n.length===1)return n[0];let s=P.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case P.Op.STAR:case P.Op.PLUS:case P.Op.QUEST:return kt.simplify1(e.op,e.flags,t.sub,e);case P.Op.REPEAT:return kt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return kt.simplify1(P.Op.STAR,e.flags,t,null);if(e.min===1)return kt.simplify1(P.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(kt.simplify1(P.Op.PLUS,e.flags,t,null)),kt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=kt.simplify1(P.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=kt.simplify1(P.Op.QUEST,e.flags,kt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?kt.concat(n):new P(P.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===P.Op.NO_MATCH)return new P(P.Op.NO_MATCH);if(i.op!==P.Op.EMPTY_MATCH){if(i.op===P.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new P(P.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new P(P.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===P.Op.EMPTY_MATCH)return n;if(n.op===P.Op.NO_MATCH)return e===P.Op.PLUS?n:new P(P.Op.EMPTY_MATCH);if(e===n.op&&(t&$.NON_GREEDY)===(n.flags&$.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&$.NON_GREEDY)===(t&$.NON_GREEDY)&&n===s.subs[0])return s;let i=new P(e);return i.flags=t,i.subs=[n],i}},UA=class Vs{static initTest(e){let t=Vs.compile(e),n=new Vs(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Vs.compileImpl(e,$.PERL,!1)}static compilePOSIX(e){return Vs.compileImpl(e,$.POSIX,!0)}static compileImpl(e,t,n){let s=Al.parse(e,t),i=s.maxCap(),a=s.namedGroups,o=FA.build(s);s=Hy.simplify(s);let c=Uy.compileRegexp(s),l=new Vs(e,c,i,n);l.prefilter=o.type===Te.Type.NONE?null:o;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=z.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Vs.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=Bf.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new pf(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===$.ANCHOR_START||n===$.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===$.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===$.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===$.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}else if(n===$.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new TA(this.prog):null}createPrefilterState(){return this.prefilter!==null?new LA(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===$.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return Bf.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=Il.maxBitStateLen(this.prog)?Il.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=Il.maxBitStateLen(this.prog))return Il.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Vy.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(Fe.fromUTF16(e),0,$.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof Hs||(z.isByteArray(e)?e=Us.utf8(e):e=Us.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,o=null){let c=e.isUTF16Encoding()?Fe.fromUTF16(e.asCharSequence(),0,n,s):Fe.fromUTF8(e.asBytes(),0,n,s),l=i===$.ANCHOR_BOTH?i:$.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,o)}matchMachineInput(e,t,n,s,i,a=null,o=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?Fe.fromUTF16(e.asCharSequence(),0,n):Fe.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,o);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(Fe.fromUTF8(e),0,$.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=Fe.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(o,i,$.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let m=o.step(i)&7;if(i+m>d[1]?i+=m:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;o<t&&a<=i;){let d=this.executeEngine(e,a,$.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let m=!0;if(d[1]===a){d[0]===c&&(m=!1);let I=e.step(a);I<0?a=i+1:a+=I&7}else a=d[1];c=d[1],m&&(s.push(n(this.pad(d))),o++)}return s}findUTF8(e){let t=this.executeEngine(Fe.fromUTF8(e),0,$.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Fe.fromUTF8(e),0,$.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Fe.fromUTF16(e),0,$.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Fe.fromUTF16(e),0,$.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Fe.fromUTF8(e),0,$.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Fe.fromUTF8(e),0,$.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Fe.fromUTF16(e),0,$.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Fe.fromUTF16(e),0,$.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Fe.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Fe.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Fe.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Fe.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Fe.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Fe.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Fe.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Fe.fromUTF16(e),t);return n.length===0?null:n}},_k=class Gs{static UNANCHORED=$.UNANCHORED;static ANCHOR_START=$.ANCHOR_START;static ANCHOR_BOTH=$.ANCHOR_BOTH;constructor(e=Gs.UNANCHORED,t=0,n=8388608){if(![Gs.UNANCHORED,Gs.ANCHOR_START,Gs.ANCHOR_BOTH].includes(e))throw new Oy("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(z.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:z.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=$.PERL;(t&It.DISABLE_UNICODE_GROUPS)!==0&&(s&=~$.UNICODE_GROUPS),(t&It.LOOKBEHINDS)!==0&&(s|=$.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new tu("Cannot add patterns after compile");z.checkPattern(e),e=z.toText(e);let t=e;(this.jsFlags&It.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&It.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&It.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Al.parse(t,this.re2Flags);return this.regexps.push(Hy.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Uy.compileSet(this.regexps),this.dfa=new pf(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=z.isByteArray(e)?Fe.fromUTF8(e):Fe.fromUTF16(e),n=$.UNANCHORED;this.anchor===Gs.ANCHOR_START?n=$.ANCHOR_START:this.anchor===Gs.ANCHOR_BOTH&&(n=$.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Vy.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},jy=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],HA=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=ae.MAX_RUNE&&e.push([t,ae.MAX_RUNE]),e},bl=r=>`\\x{${r.toString(16).toUpperCase()}}`,qy=r=>r.map(([e,t])=>e===t?bl(e):`${bl(e)}-${bl(t)}`).join(""),Sy=qy(jy),jA=qy(HA(jy)),qA="[^\\n\\r\\x{2028}\\x{2029}]",$A="unsupported named backreference",Ry="unsupported class set syntax of the v flag",KA=class rr{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!rr.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!z.isString(e))return e;e=z.toText(e);let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,d=[],m=!1,I=null,g=0;for(;g<c;){let O=e[g];if(O==="\\"){if(g+1<c)switch(O=e[g+1],O){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<c){let Y=e[g+2].charCodeAt(0);if(Y>=65&&Y<=90||Y>=97&&Y<=122){let oe=Y%32;a+="\\x",a+=(oe>>4).toString(16).toUpperCase(),a+=(oe&15).toString(16).toUpperCase(),g+=3,o=!0;continue}}a+="c",g+=2,o=!0;continue;case"u":if(g+2<c)if(e[g+2]==="{"){let Y=g+3,oe=!1,De=!1;for(;Y<c;){let ge=e[Y];if(ge==="}"){De=!0;break}if(!rr.isHexadecimal(ge))break;oe=!0,Y++}if(De&&oe){a+="\\x",g+=2,o=!0;continue}}else{let Y=rr.unicodeEscapeAt(e,g);if(Y>=0){let oe=Y>=55296&&Y<=56319?rr.unicodeEscapeAt(e,g+6):-1;oe>=56320&&oe<=57343?(a+=bl((Y-55296<<10)+(oe-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),o=!0;continue}}a+="u",g+=2,o=!0;continue;case"x":{let Y=!1;if(g+2<c&&e[g+2]==="{"){let oe=g+3,De=!1,ge=!1;for(;oe<c;){let R=e[oe];if(R==="}"){ge=!0;break}if(!rr.isHexadecimal(R))break;De=!0,oe++}ge&&De&&(Y=!0)}else g+3<c&&rr.isHexadecimal(e[g+2])&&rr.isHexadecimal(e[g+3])&&(Y=!0);Y?(a+="\\x",g+=2):(a+="x",g+=2,o=!0);continue}case"s":case"S":{l?(a+=O==="s"?Sy:jA,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(O==="s"?"[":"[^")+Sy+"]",g+=2),o=!0;continue}case"k":if(!l&&I===null){let Y=e[g+2]==="<"?e.indexOf(">",g+3):-1;I=Y<0?"\\k":e.substring(g,Y+1)}a+="k",g+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+O,g+=2;continue;default:{if(O==="q"&&l&&i)throw new xe(Ry,e.substring(h));let Y=e.codePointAt(g+1);if(Y>=48&&Y<=57||Y>=65&&Y<=90||Y>=97&&Y<=122){let oe=z.charCount(Y);a+=e.substring(g+1,g+1+oe),g+=oe+1,o=!0}else{a+="\\";let oe=z.charCount(Y);a+=e.substring(g+1,g+1+oe),g+=oe+1}continue}}}else if(O==="/"){a+="\\/",g+=1,o=!0;continue}else if(O==="."&&!l&&n&&!s){a+=qA,g+=1,o=!0;continue}else{if(l&&i&&(O==="["||(O==="-"||O==="&")&&e[g+1]===O))throw new xe(Ry,e.substring(h));if(l&&O==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,o=!0;continue}else if(O==="["){if(!l&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,o=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,o=!0;continue}l||(h=g),l=!0}else if(O==="]")l=!1;else if(!l&&O==="("){if(d.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<c&&!"=!>)".includes(e[g+3])){m=!0,a+="(?P<",g+=3,o=!0;continue}s=rr.dotAllInGroup(e,g+2,s)}}else!l&&O===")"&&d.length>0&&(s=d.pop())}let J=e.codePointAt(g),ne=z.charCount(J);a+=e.substring(g,g+ne),g+=ne}if(m&&I!==null)throw new xe($A,I);let N=o?a:e;return t.length>0?`(?${t})${N}`:N}},Py=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},Sl=class Ln{static CASE_INSENSITIVE=It.CASE_INSENSITIVE;static DOTALL=It.DOTALL;static MULTILINE=It.MULTILINE;static DISABLE_UNICODE_GROUPS=It.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=It.LONGEST_MATCH;static LOOKBEHINDS=It.LOOKBEHINDS;static quote(e){return z.quoteMeta(e)}static quoteReplacement(e,t=!1){return ny.quoteReplacement(e,t)}static translateRegExp(e){return KA.translate(e)}static compile(e,t=0){z.checkPattern(e),z.checkFlags(t),e=z.toText(e);let n=e;(t&Ln.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Ln.DOTALL)!==0&&(n=`(?s)${n}`),(t&Ln.MULTILINE)!==0&&(n=`(?m)${n}`);let s=$.PERL;(t&Ln.DISABLE_UNICODE_GROUPS)!==0&&(s&=~$.UNICODE_GROUPS),(t&Ln.LOOKBEHINDS)!==0&&(s|=$.LOOKBEHIND);let i=new Ln(e,t);return i.re2Input=UA.compileImpl(n,s,(t&Ln.LONGEST_MATCH)!==0),i}static matches(e,t){return Ln.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Ln(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return z.isByteArray(e)&&(e=Us.utf8(e)),new ny(this,e)}test(e){return z.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=z.isByteArray(e)?Fe.fromUTF8(e):Fe.fromUTF16(e);return this.re2Input.executeEngine(t,0,$.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Py(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:z.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Py(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eo="13.5.0";function eD(r){eo=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ci=new Sr("@firebase/firestore");function la(){return ci.logLevel}function W(r,...e){if(ci.logLevel<=ve.DEBUG){let t=e.map(Om);ci.debug(`Firestore (${eo}): ${r}`,...t)}}function Ze(r,...e){if(ci.logLevel<=ve.ERROR){let t=e.map(Om);ci.error(`Firestore (${eo}): ${r}`,...t)}}function hn(r,...e){if(ci.logLevel<=ve.WARN){let t=e.map(Om);ci.warn(`Firestore (${eo}): ${r}`,...t)}}function Om(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ce(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,tD(r,n,t)}function tD(r,e,t){let n=`FIRESTORE (${eo}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Ze(n),new Error(n)}function te(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||tD(e,s,n)}function de(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JA(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _a=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=JA(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function ye(r,e){return r<e?-1:r>e?1:0}function wu(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return mf(s)===mf(i)?ye(s,i):mf(s)?1:-1}return ye(r.length,e.length)}var zA=55296,WA=57343;function mf(r){let e=r.charCodeAt(0);return e>=zA&&e<=WA}function ya(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function nD(r){return r+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e=class r{constructor(e,t){this.comparator=e,this.root=t||Hn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Hn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Hn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new pa(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new pa(this.root,e,this.comparator,!1)}getReverseIterator(){return new pa(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new pa(this.root,e,this.comparator,!0)}},pa=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Hn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ce(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ce(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ce(27949);return e+(this.isRed()?0:1)}};Hn.EMPTY=null,Hn.RED=!0,Hn.BLACK=!1;Hn.EMPTY=new class{constructor(){this.size=0}get key(){throw ce(57766)}get value(){throw ce(16141)}get color(){throw ce(16727)}get left(){throw ce(29726)}get right(){throw ce(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Hn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Me=class r{constructor(e){this.comparator=e,this.data=new $e(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new $l(this.data.getIterator())}getIteratorFrom(e){return new $l(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},$l=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function ra(r){return r.hasNext()?r.getNext():void 0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},X=class extends jt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wa="__name__",Kl=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&ce(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ce(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ye(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):wu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return tr.fromString(e.substring(4,e.length-2))}},Se=class r extends Kl{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new X(j.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},QA=/^[_a-zA-Z][_a-zA-Z0-9]*$/,rt=class ha extends Kl{construct(e,t,n){return new ha(e,t,n)}static isValidIdentifier(e){return QA.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ha.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===wa}static keyField(){return new ha([wa])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new X(j.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new X(j.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new X(j.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new X(j.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ha(t)}static emptyPath(){return new ha([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt=class r{constructor(e){this.fields=e,e.sort(rt.comparator)}static empty(){return new r([])}unionWith(e){let t=new Me(rt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ya(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function li(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function cs(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function rD(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function sD(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var se=class r{constructor(e){this.path=e}static fromPath(e){return new r(Se.fromString(e))}static fromName(e){return new r(Se.fromString(e).popFirst(5))}static empty(){return new r(Se.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Se.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Se.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new Se(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iD(r,e,t){if(!t)throw new X(j.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function aD(r,e,t,n){if(e===!0&&n===!0)throw new X(j.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function $y(r){if(!se.isDocumentKey(r))throw new X(j.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Ky(r){if(se.isDocumentKey(r))throw new X(j.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function ec(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function tc(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":ce(12329,{type:typeof r})}function Ni(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new X(j.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=tc(r);throw new X(j.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function et(r,e){let t={typeString:r};return e&&(t.value=e),t}function nc(r,e){if(!ec(r))throw new X(j.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new X(j.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jy=-62135596800,zy=1e6,je=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*zy);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new X(j.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new X(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new X(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Jy)throw new X(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new X(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/zy}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new X(j.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ye(this.nanoseconds,e.nanoseconds):ye(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(nc(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Jy;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};je._jsonSchemaVersion="firestore/timestamp/1.0",je._jsonSchema={type:et("string",je._jsonSchemaVersion),seconds:et("number"),nanoseconds:et("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jl=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ge=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Jl("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ye(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ge.EMPTY_BYTE_STRING=new Ge("");var YA=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function hr(r){if(te(!!r,39018),typeof r=="string"){let e=0,t=YA.exec(r);if(te(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:qe(r.seconds),nanos:qe(r.nanos)}}function qe(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Dn(r){return typeof r=="string"?Ge.fromBase64String(r):Ge.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oD="server_timestamp",uD="__type__",cD="__previous_value__",lD="__local_write_time__";function oB(r){return(r?.mapValue?.fields||{})[uD]?.stringValue===oD}function rc(r){let e=r.mapValue.fields[cD];return oB(e)?rc(e):e}function Da(r){let e=hr(r.mapValue.fields[lD].timestampValue);return new je(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vf=class{constructor(e,t,n,s,i,a,o,c,l,h,d,m,I){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=m,this.grpcFlowControlWindow=I}},zl="(default)",Hr=class r{constructor(e,t){this.projectId=e,this.database=t||zl}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===zl}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function hD(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new X(j.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Hr(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xe=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let o=0;o<r.C;o++)a[o]=e[o+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let c=e[a]*s[o];n[o+a+1]=n[o+a+1]+(c&r.te)&0xffffffffffffffffn,n[o+a]=n[o+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _t,ga,Af,Fl,Ml,lu;Xe.C=59,Xe.p=646456993,Xe.m=-646457032,Xe.M=0xccccccccccccd00,Xe.oe=0x8000000000000000n,Xe.H=2147483648,Xe.te=0x00000000ffffffffn,Xe._e=0xffffffff00000000n,Xe.N=Math.log(10)/Math.log(2),Xe.B=1/Math.log(2),Xe.q=2147483647,Xe.S=0xffffffffn,Xe.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Xe.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ve=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Xe.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===gt(r,_t,"f",ga)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===gt(r,_t,"f",ga)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+gt(r,_t,"m",Af).call(r,this.u)+gt(r,_t,"m",Af).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Xe.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,gt(r,_t,"m",lu).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;gt(r,_t,"m",Fl).call(r,e,n);)t[s++]=gt(r,_t,"m",Ml).call(r,e,n++);if(e[n]==="."){let c=++n;for(;gt(r,_t,"m",Fl).call(r,e,n);)t[s++]=gt(r,_t,"m",Ml).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;gt(r,_t,"m",Fl).call(r,e,n);)if(c=10*c+gt(r,_t,"m",Ml).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=Xe.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};_t=Ve,Af=function(e){return e.toString(16).padStart(16,"0")},Fl=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Ml=function(e,t){return e.codePointAt(t)-48},lu=function(e){return e+Xe.q},ga={value:Number(Xe.S)},Ve.he=new Ve(!1,0,0n,0n),Ve.Te=new Ve(!0,0,0n,0n),Ve.NaN=new Ve(!1,gt(Ve,_t,"f",ga),1n<<63n,0n),Ve.le=new Ve(!0,gt(Ve,_t,"f",ga),0n,0n),Ve.Ee=new Ve(!1,gt(Ve,_t,"f",ga),0n,0n),new Ve(!0,gt(Ve,_t,"m",lu).call(Ve,63),0n,0n),new Ve(!1,gt(Ve,_t,"m",lu).call(Ve,0),0n,0n),new Ve(!0,gt(Ve,_t,"m",lu).call(Ve,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ei=-1;function uB(r){return r==null}function Ia(r){return r===0&&1/r==-1/0}function BD(r){return typeof r=="number"&&Number.isInteger(r)&&!Ia(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function dD(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cB="__type__",lB="__vector__",hi="value",XA="server_timestamp",xm="__min__",sc="__max__",Mn="__regex__",Ta="pattern",ba="options",Bi="__oid__",ls="__int__",Br="__decimal128__",ar="__request_timestamp__",Du="seconds",Iu="increment",va="__binary__",dr={nullValue:"NULL_VALUE"},Qs={mapValue:{fields:{__type__:{stringValue:sc}}}},fD={mapValue:{fields:{[cB]:{stringValue:lB},[hi]:{arrayValue:{}}}}},Lm={mapValue:{fields:{[xm]:{nullValue:"NULL_VALUE"}}}},Fm={mapValue:{fields:{[sc]:{nullValue:"NULL_VALUE"}}}},pD={mapValue:{fields:{[Bi]:{stringValue:""}}}},gD={mapValue:{fields:{[ar]:{mapValue:{fields:{[Du]:{integerValue:0},[Iu]:{integerValue:0}}}}}}},mD={mapValue:{fields:{[Mn]:{mapValue:{fields:{[Ta]:{stringValue:""},[ba]:{stringValue:""}}}}}}},me,un;(un=me||(me={})).Pe="regexValue",un.Ie="bsonObjectIdValue",un.Re="int32Value",un.Ae="decimal128Value",un.Ve="bsonTimestampValue",un.de="bsonBinaryValue",un.fe="minKeyValue",un.me="maxKeyValue",un.pe="maxValue",un.ge="vectorValue",un.ye="serverTimestampValue",un.we="regularMapValue";var Wy={[lB]:me.ge,[sc]:me.pe,[XA]:me.ye},CD={[Mn]:me.Pe,[Bi]:me.Ie,[ls]:me.Re,[Br]:me.Ae,[ar]:me.Ve,[va]:me.de,[xm]:me.fe,[sc]:me.me},ZA=new Set(Object.values(CD)),Jt={booleanValue:!0},wt={booleanValue:!1};function st(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return ce(28295,{value:r});switch(ic(r)){case me.ye:return 6;case me.pe:return 9007199254740991;case me.ge:return 14;case me.Pe:return 12;case me.Ie:return 10;case me.Re:case me.Ae:return 3;case me.Ve:return 5;case me.de:return 8;case me.fe:return 1;case me.me:return 16;default:return 15}}function Bn(r,e,t){if(r===e)return!0;let n=st(r);if(n!==st(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return Da(r).isEqual(Da(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=hr(i.timestampValue),c=hr(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return wD(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return qe(i.geoPointValue.latitude)===qe(a.geoPointValue.latitude)&&qe(i.geoPointValue.longitude)===qe(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(dn(i)&&dn(a))return _D(i,a)===0;if("integerValue"in i&&"integerValue"in a||jr(i)&&jr(a))return bu(i)===bu(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=qe(i.doubleValue),l=qe(a.doubleValue);else{if(!o?.be)return!1;c=qe(i.integerValue??i.doubleValue),l=qe(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||Ia(c)===Ia(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return ya(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Bn(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(li(c)!==li(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!Bn(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return yD(r,e)===0;case 12:return DD(r,e)===0;case 10:return ID(r,e)===0;default:return ce(52216,{left:r})}}function Tu(r,e){return(r.values||[]).find(t=>Bn(t,e))!==void 0}function Ft(r,e){if(r===e)return 0;let t=st(r),n=st(e);if(t!==n)return ye(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ye(r.booleanValue,e.booleanValue);case 3:return vu(r,e);case 4:return Yy(r.timestampValue,e.timestampValue);case 6:return Yy(Da(r),Da(e));case 7:return wu(r.stringValue,e.stringValue);case 8:return wD(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=ye(o[l],c[l]);if(h!==0)return h}return ye(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=ye(qe(i.latitude),qe(a.latitude));return o!==0?o:ye(qe(i.longitude),qe(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Xy(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[hi]?.arrayValue,h=c[hi]?.arrayValue,d=ye(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Xy(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Qs.mapValue&&a===Qs.mapValue)return 0;if(i===Qs.mapValue)return 1;if(a===Qs.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let m=wu(c[d],h[d]);if(m!==0)return m;let I=Ft(o[c[d]],l[h[d]]);if(I!==0)return I}return ye(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return yD(r,e);case 12:return DD(r,e);case 10:return ID(r,e);default:throw ce(23264,{ve:t})}}function bu(r){let e;return e=jr(r)?r.mapValue.fields[ls].integerValue:r.integerValue||r.doubleValue,qe(e)}function ED(r){return r.mapValue.fields[Br].stringValue}function vu(r,e){if(dn(r)||dn(e))return _D(r,e);let t=bu(r),n=bu(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:ye(t,n)}function _D(r,e){let t=Qy(r),n=Qy(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Qy(r){return dn(r)?Ve.fromString(ED(r)):Ve.fromNumber(bu(r))}function Yy(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ye(r,e);let t=hr(r),n=hr(e),s=ye(t.seconds,n.seconds);return s!==0?s:ye(t.nanos,n.nanos)}function Xy(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Ft(t[s],n[s]);if(i!==void 0&&i!==0)return i}return ye(t.length,n.length)}function yD(r,e){let t=r.mapValue.fields?.[ar].mapValue?.fields?.[Du],n=e.mapValue.fields?.[ar].mapValue?.fields?.[Du],s=r.mapValue.fields?.[ar].mapValue?.fields?.[Iu],i=e.mapValue.fields?.[ar].mapValue?.fields?.[Iu],a=vu(t,n);return a!==0?a:vu(s,i)}function Zy(r){if("bytesValue"in r)return{subtype:0,bytes:Dn(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[va],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=Dn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Ge.fromUint8Array(a)}}function wD(r,e){let t=Zy(r),n=Zy(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function DD(r,e){let t=r.mapValue.fields,n=t?.[Mn]?.mapValue?.fields?.[Ta]?.stringValue??"",s=t?.[Mn]?.mapValue?.fields?.[ba]?.stringValue??"",i=e.mapValue.fields,a=i?.[Mn]?.mapValue?.fields?.[Ta]?.stringValue??"",o=i?.[Mn]?.mapValue?.fields?.[ba]?.stringValue??"",c=wu(n,a);return c!==0?c:ye(s,o)}function ID(r,e){return wu(r.mapValue.fields?.[Bi]?.stringValue??"",e.mapValue.fields?.[Bi]?.stringValue??"")}function Aa(r){return Sf(r)}function Sf(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=hr(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return Dn(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return se.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=Sf(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${Sf(t.fields[a])}`;return s+"}"})(r.mapValue):ce(61005,{value:r})}function Wl(r){switch(st(r)){case 0:case 2:return 4;case 3:return dn(r)?16:8;case 4:case 11:return 16;case 6:let e=rc(r);return e?16+Wl(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?Dn(r.bytesValue).approximateByteSize():ew(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Wl(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return ew(r.mapValue);default:throw ce(13486,{value:r})}}function ew(r){let e=0;return cs(r.fields,(t,n)=>{e+=t.length+Wl(n)}),e}function di(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Vn(r){return!!r&&"integerValue"in r}function Gn(r){return!!r&&"doubleValue"in r}function dn(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return li(e)===1&&e[Br]&&!!e[Br].stringValue}function jr(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return li(e)===1&&e[ls]?.integerValue!==void 0}function fr(r){return Vn(r)||Gn(r)||!!r&&jr(r)||!!r&&dn(r)}function qr(r){return!!r&&"arrayValue"in r}function en(r){return!!r&&"nullValue"in r}function Dt(r){return!(!Gn(r)||!isNaN(Number(r.doubleValue)))||!(!dn(r)||ED(r)!=="NaN")}function ti(r){return!!r&&"mapValue"in r}function ic(r){if(!r.mapValue?.fields)return me.we;let e=r.mapValue.fields,t=e[cB]?.stringValue;if(t&&Wy[t])return Wy[t];if(li(e)===1){let n=Object.keys(e);return CD[n[0]]??me.we}return me.we}function Rf(r){return(r?.mapValue?.fields||{})[cB]?.stringValue===lB}function Pf(r){return(r?.mapValue?.fields||{})[hi]?.arrayValue}function Bu(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return cs(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Bu(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Bu(r.arrayValue.values[t]);return e}return{...r}}function eS(r){if("nullValue"in r)return dr;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return di(Hr.empty(),se.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return ce(35942,{value:r});switch(ic(r)){case me.ge:return fD;case me.Ie:return pD;case me.Ve:return gD;case me.de:return{bytesValue:""};case me.Pe:return mD;case me.Re:case me.Ae:return{doubleValue:NaN};case me.fe:return Lm;case me.me:return Fm;default:return{mapValue:{}}}}function tS(r){if("nullValue"in r)return Lm;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return gD;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return di(Hr.empty(),se.empty());if("referenceValue"in r)return pD;if("geoPointValue"in r)return mD;if("arrayValue"in r)return fD;if(!("mapValue"in r))return ce(61959,{value:r});switch(ic(r)){case me.ge:return{mapValue:{}};case me.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case me.Ve:return{stringValue:""};case me.de:return di(Hr.empty(),se.empty());case me.Pe:return{arrayValue:{}};case me.Re:case me.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case me.fe:return{booleanValue:!1};case me.me:return Qs;default:return Fm}}function tw(r,e){let t=Ft(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function nw(r,e){let t=Ft(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bt=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!ti(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Bu(t)}setAll(e){let t=rt.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=Bu(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());ti(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Bn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];ti(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){cs(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(Bu(this.value))}};function TD(r){let e=[];return cs(r.fields,(t,n)=>{let s=new rt([t]);if(ti(n)&&!(function(a){return ZA.has(ic(a))})(n)){let i=TD(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new Zt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mm(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ia(e)?"-0":e}}function ma(r){return{integerValue:""+r}}function hB(r,e,t){return BD(e)?ma(e):Mm(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sa=class{constructor(){this._=void 0}};function nS(r,e,t){return r instanceof fi?(function(s,i){let a={fields:{[uD]:{stringValue:oD},[lD]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&oB(i)&&(i=rc(i)),i&&(a.fields[cD]=i),{mapValue:a}})(t,e):r instanceof $r?vD(r,e):r instanceof Kr?AD(r,e):r instanceof Jr?(function(s,i){let a=bD(s,i),o=rw(a)+rw(s.De);return dn(a)||dn(s.De)?{mapValue:{fields:{[Br]:{stringValue:o.toString()}}}}:jr(a)?Gn(s.De)?{doubleValue:o}:Vn(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[ls]:ma(o)}}}:Vn(a)&&(Vn(s.De)||jr(s.De))?ma(o):Mm(s.serializer,o)})(r,e):r instanceof pi?(function(s,i){return!fr(i)||Dt(s.De)?s.De:Dt(i)?i:vu(s.De,i)<0?s.De:i})(r,e):r instanceof gi?(function(s,i){return!fr(i)||Dt(s.De)?s.De:Dt(i)?i:vu(s.De,i)>0?s.De:i})(r,e):void 0}function rS(r,e,t){return r instanceof $r?vD(r,e):r instanceof Kr?AD(r,e):t}function bD(r,e){return r instanceof Jr?fr(e)?e:{integerValue:0}:null}var fi=class extends Sa{},$r=class extends Sa{constructor(e){super(),this.elements=e}};function vD(r,e){let t=SD(e);for(let n of r.elements)t.some(s=>Bn(s,n))||t.push(n);return{arrayValue:{values:t}}}var Kr=class extends Sa{constructor(e){super(),this.elements=e}};function AD(r,e){let t=SD(e);for(let n of r.elements)t=t.filter(s=>!Bn(s,n));return{arrayValue:{values:t}}}var Au=class extends Sa{constructor(e,t){super(),this.serializer=e,this.De=t}},Jr=class extends Au{},pi=class extends Au{},gi=class extends Au{};function rw(r){return Vn(r)?qe(r.integerValue):Gn(r)?qe(r.doubleValue):jr(r)?qe(r.mapValue.fields[ls].integerValue):dn(r)?parseFloat(r.mapValue.fields[Br].stringValue):0}function SD(r){return qr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nf=class{constructor(e,t){this.field=e,this.transform=t}};function sS(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof $r&&s instanceof $r||n instanceof Kr&&s instanceof Kr?ya(n.elements,s.elements,Bn):n instanceof Jr&&s instanceof Jr||n instanceof pi&&s instanceof pi||n instanceof gi&&s instanceof gi?Bn(n.De,s.De):n instanceof fi&&s instanceof fi})(r.transform,e.transform)}var kf=class{constructor(e,t){this.version=e,this.transformResults=t}},Kt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Vl(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Ra=class{};function RD(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new mi(r.key,Kt.none()):new zr(r.key,r.data,Kt.none());{let t=r.data,n=bt.empty(),s=new Me(rt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new In(r.key,n,new Zt(s.toArray()),Kt.none())}}function iS(r,e,t){r instanceof zr?(function(s,i,a){let o=s.value.clone(),c=iw(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof In?(function(s,i,a){if(!Vl(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=iw(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(PD(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function du(r,e,t,n){return r instanceof zr?(function(i,a,o,c){if(!Vl(i.precondition,a))return o;let l=i.value.clone(),h=aw(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof In?(function(i,a,o,c){if(!Vl(i.precondition,a))return o;let l=aw(i.fieldTransforms,c,a),h=a.data;return h.setAll(PD(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,o){return Vl(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function aS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=bD(n.transform,s||null);i!=null&&(t===null&&(t=bt.empty()),t.set(n.field,i))}return t||null}function sw(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ya(n,s,(i,a)=>sS(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var zr=class extends Ra{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},In=class extends Ra{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function PD(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function iw(r,e,t){let n=new Map;te(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,rS(a,o,t[s]))}return n}function aw(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,nS(i,a,e))}return n}var mi=class extends Ra{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Ql=class extends Ra{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pr=class{constructor(e,t){this.position=e,this.inclusive=t}};function ow(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=se.comparator(se.fromName(a.referenceValue),t.key):n=Ft(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function uw(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Bn(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yl=class{},Ae=class r extends Yl{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Lf(e,t,n):t==="array-contains"?new Vf(e,n):t==="in"?new Xl(e,n):t==="not-in"?new Gf(e,n):t==="array-contains-any"?new Uf(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Ff(e,n):new Mf(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ft(t,this.value)):t!==null&&st(this.value)===st(t)&&this.matchesComparison(Ft(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ce(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Le=class r extends Yl{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return Pa(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function Pa(r){return r.op==="and"}function Of(r){return r.op==="or"}function Vm(r){return ND(r)&&Pa(r)}function ND(r){for(let e of r.filters)if(e instanceof Le)return!1;return!0}function xf(r){if(r instanceof Ae)return r.field.canonicalString()+r.op.toString()+Aa(r.value);if(Vm(r))return r.filters.map(e=>xf(e)).join(",");{let e=r.filters.map(t=>xf(t)).join(",");return`${r.op}(${e})`}}function kD(r,e){return r instanceof Ae?(function(n,s){return s instanceof Ae&&n.op===s.op&&n.field.isEqual(s.field)&&Bn(n.value,s.value)})(r,e):r instanceof Le?(function(n,s){return s instanceof Le&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&kD(a,s.filters[o]),!0):!1})(r,e):void ce(19439)}function OD(r,e){let t=r.filters.concat(e);return Le.create(t,r.op)}function xD(r){return r instanceof Ae?(function(t){return`${t.field.canonicalString()} ${t.op} ${Aa(t.value)}`})(r):r instanceof Le?(function(t){return t.op.toString()+" {"+t.getFilters().map(xD).join(" ,")+"}"})(r):"Filter"}var Lf=class extends Ae{constructor(e,t,n){super(e,t,n),this.key=se.fromName(n.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},Ff=class extends Ae{constructor(e,t){super(e,"in",t),this.keys=LD("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Mf=class extends Ae{constructor(e,t){super(e,"not-in",t),this.keys=LD("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function LD(r,e){return(e.arrayValue?.values||[]).map(t=>se.fromName(t.referenceValue))}var Vf=class extends Ae{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return qr(t)&&Tu(t.arrayValue,this.value)}},Xl=class extends Ae{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Tu(this.value.arrayValue,t)}},Gf=class extends Ae{constructor(e,t){super(e,"not-in",t)}matches(e){if(Tu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Tu(this.value.arrayValue,t)}},Uf=class extends Ae{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!qr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Tu(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ci=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function oS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ce=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new je(0,0))}static max(){return new r(new je(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vt=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,Ce.min(),Ce.min(),Ce.min(),bt.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,Ce.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,Ce.min(),Ce.min(),bt.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,Ce.min(),Ce.min(),bt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Ce.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=bt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=bt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Ce.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Na=-1,Ei=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function Hf(r){return r.fields.find(e=>e.kind===2)}function js(r){return r.fields.filter(e=>e.kind!==2)}Ei.UNKNOWN_ID=-1;var ni=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var ka=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,fn.min())}};function FD(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=Ce.fromTimestamp(n===1e9?new je(t+1,0):new je(t,n));return new fn(s,se.empty(),e)}function MD(r){return new fn(r.readTime,r.key,Na)}var fn=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(Ce.min(),se.empty(),Na)}static max(){return new r(Ce.max(),se.empty(),Na)}};function Gm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(r.documentKey,e.documentKey),t!==0?t:ye(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jf=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function qf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new jf(r,e,t,n,s,i,a)}function Zl(r){let e=de(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>xf(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),uB(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Aa(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Aa(n)).join(",")),e.Me=t}return e.Me}function Um(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!oS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!kD(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!uw(r.startAt,e.startAt)&&uw(r.endAt,e.endAt)}function sr(r){return!!r.isCorePipeline}function Hm(r){return!!r.path&&se.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function eh(r,e){return r.filters.filter(t=>t instanceof Ae&&t.field.isEqual(e))}function cw(r,e,t){let n=dr,s=!0;for(let i of eh(r,e)){let a=dr,o=!0;switch(i.op){case"<":case"<=":a=eS(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=Lm}tw({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];tw({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function lw(r,e,t){let n=Qs,s=!0;for(let i of eh(r,e)){let a=Qs,o=!0;switch(i.op){case">=":case">":a=tS(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=Fm}nw({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];nw({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _i=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function VD(r,e,t,n,s,i,a,o){return new _i(r,e,t,n,s,i,a,o)}function to(r){return new _i(r)}function hw(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function uS(r){return se.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function jm(r){return r.collectionGroup!==null}function Ca(r){let e=de(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Me(rt.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Ci(i,n))}),t.has(rt.keyField().canonicalString())||e.Ne.push(new Ci(rt.keyField(),n))}return e.Ne}function tn(r){let e=de(r);return e.Be||(e.Be=cS(e,Ca(r))),e.Be}function cS(r,e){if(r.limitType==="F")return qf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Ci(s.field,i)});let t=r.endAt?new pr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new pr(r.startAt.position,r.startAt.inclusive):null;return qf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function BB(r,e){let t=r.filters.concat([e]);return new _i(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function th(r,e,t){return new _i(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function lS(r,e){return Um(tn(r),tn(e))&&r.limitType===e.limitType}function fu(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>xD(s)).join(", ")}]`),uB(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Aa(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Aa(s)).join(",")),`Target(${n})`})(tn(r))}; limitType=${r.limitType})`}function dB(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):se.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of Ca(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=ow(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,Ca(n),s)||n.endAt&&!(function(a,o,c){let l=ow(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,Ca(n),s))})(r,e)}function qm(r){return(e,t)=>{let n=!1;for(let s of Ca(r)){let i=hS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function hS(r,e,t){let n=r.field.isKeyField()?se.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?Ft(c,l):ce(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return ce(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $f=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tt,Pe;function BS(r){switch(r){case j.OK:return ce(64938);case j.CANCELLED:case j.UNKNOWN:case j.DEADLINE_EXCEEDED:case j.RESOURCE_EXHAUSTED:case j.INTERNAL:case j.UNAVAILABLE:case j.UNAUTHENTICATED:return!1;case j.INVALID_ARGUMENT:case j.NOT_FOUND:case j.ALREADY_EXISTS:case j.PERMISSION_DENIED:case j.FAILED_PRECONDITION:case j.ABORTED:case j.OUT_OF_RANGE:case j.UNIMPLEMENTED:case j.DATA_LOSS:return!0;default:return ce(15467,{code:r})}}function GD(r){if(r===void 0)return Ze("GRPC error has no .code"),j.UNKNOWN;switch(r){case tt.OK:return j.OK;case tt.CANCELLED:return j.CANCELLED;case tt.UNKNOWN:return j.UNKNOWN;case tt.DEADLINE_EXCEEDED:return j.DEADLINE_EXCEEDED;case tt.RESOURCE_EXHAUSTED:return j.RESOURCE_EXHAUSTED;case tt.INTERNAL:return j.INTERNAL;case tt.UNAVAILABLE:return j.UNAVAILABLE;case tt.UNAUTHENTICATED:return j.UNAUTHENTICATED;case tt.INVALID_ARGUMENT:return j.INVALID_ARGUMENT;case tt.NOT_FOUND:return j.NOT_FOUND;case tt.ALREADY_EXISTS:return j.ALREADY_EXISTS;case tt.PERMISSION_DENIED:return j.PERMISSION_DENIED;case tt.FAILED_PRECONDITION:return j.FAILED_PRECONDITION;case tt.ABORTED:return j.ABORTED;case tt.OUT_OF_RANGE:return j.OUT_OF_RANGE;case tt.UNIMPLEMENTED:return j.UNIMPLEMENTED;case tt.DATA_LOSS:return j.DATA_LOSS;default:return ce(39323,{code:r})}}(Pe=tt||(tt={}))[Pe.OK=0]="OK",Pe[Pe.CANCELLED=1]="CANCELLED",Pe[Pe.UNKNOWN=2]="UNKNOWN",Pe[Pe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Pe[Pe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Pe[Pe.NOT_FOUND=5]="NOT_FOUND",Pe[Pe.ALREADY_EXISTS=6]="ALREADY_EXISTS",Pe[Pe.PERMISSION_DENIED=7]="PERMISSION_DENIED",Pe[Pe.UNAUTHENTICATED=16]="UNAUTHENTICATED",Pe[Pe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Pe[Pe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Pe[Pe.ABORTED=10]="ABORTED",Pe[Pe.OUT_OF_RANGE=11]="OUT_OF_RANGE",Pe[Pe.UNIMPLEMENTED=12]="UNIMPLEMENTED",Pe[Pe.INTERNAL=13]="INTERNAL",Pe[Pe.UNAVAILABLE=14]="UNAVAILABLE",Pe[Pe.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){cs(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return sD(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dS=new $e(se.comparator);function ut(){return dS}var UD=new $e(se.comparator);function $s(...r){let e=UD;for(let t of r)e=e.insert(t.key,t);return e}function HD(r){let e=UD;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function cn(){return pu()}function jD(){return pu()}function pu(){return new Tn(r=>r.toString(),(r,e)=>r.isEqual(e))}var fS=new $e(se.comparator),pS=new Me(se.comparator);function Ie(...r){let e=pS;for(let t of r)e=e.add(t);return e}var gS=new Me(ye);function $m(){return gS}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mS=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CS(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ES=new tr([4294967295,4294967295],0);function Bw(r){let e=CS().encode(r),t=new Qd;return t.update(e),new Uint8Array(t.digest())}function dw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new tr([t,n],0),new tr([s,i],0)]}var Kf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Ys(`Invalid padding: ${t}`);if(n<0)throw new Ys(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ys(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Ys(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=tr.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(tr.fromNumber(n)));return s.compare(ES)===1&&(s=new tr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=Bw(e),[n,s]=dw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=Bw(e),[n,s]=dw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Ys=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oa=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Su.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(Ce.min(),s,new $e(ye),ut(),ut(),Ie())}},Su=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Ie(),Ie(),Ie())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ea=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},nh=class{constructor(e,t){this.targetId=e,this.Ge=t}},rh=class{constructor(e,t,n=Ge.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},sh=class{constructor(e){this.targetId=e,this.je=0,this.ze=fw(),this.He=Ge.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=Ie(),t=Ie(),n=Ie();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:ce(38017,{changeType:i})}}),new Su(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=fw()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,te(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},iu="WatchChangeAggregator",Jf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=ut(),this.Et=Rl(),this.ht=ut(),this.Tt=Rl(),this.Pt=new $e(ye)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ce(56790,{state:e.state})}else W(iu,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return sr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Hm(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new se(sr(i)?Se.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,vt.newNoDocument(a,Ce.min()))}else te(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}mS?.o((function(h,d,m,I,g){let N={localCacheCount:h,existenceFilterCount:d.count,databaseId:m.database,projectId:m.projectId},O=d.unchangedNames;return O&&(N.bloomFilter={applied:g===0,hashCount:O?.hashCount??0,bitmapLength:O?.bits?.bitmap?.length??0,padding:O?.bits?.padding??0,mightContain:J=>I?.mightContain(J)??!1}),N})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=Dn(n).toUint8Array()}catch(c){if(c instanceof Jl)return hn("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Kf(a,s,i)}catch(c){return hn(c instanceof Ys?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=sr(o.target)?Se.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new se(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,vt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=Ie();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Oa(e,t,this.Pt,this.lt,this.ht,n);return this.lt=ut(),this.Et=Rl(),this.ht=ut(),this.Tt=Rl(),this.Pt=new $e(ye),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void W(iu,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),sr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(sr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):W(iu,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(W(iu,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new sh(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Me(ye),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Me(ye),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||W(iu,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new sh(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function Rl(){return new $e(se.comparator)}function fw(){return new $e(se.comparator)}var _S={asc:"ASCENDING",desc:"DESCENDING"},yS={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},wS={and:"AND",or:"OR"},zf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Wf(r,e){return r.useProto3Json||uB(e)?e:{value:e}}function ri(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Km(r){let e=hr(r);return new je(e.seconds,e.nanos)}function Qf(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Gl(r,e){return ri(r,e.toTimestamp())}function Ut(r){return te(!!r,49232),Ce.fromTimestamp(Km(r))}function Jm(r,e){return Yf(r,e).canonicalString()}function Yf(r,e){let t=(function(s){return new Se(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function qD(r){let e=Se.fromString(r);return te(eI(e),10190,{key:e.toString()}),e}function Ru(r,e){return Jm(r.databaseId,e.path)}function si(r,e){let t=qD(e);if(t.get(1)!==r.databaseId.projectId)throw new X(j.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new X(j.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new se(JD(t))}function $D(r,e){return Jm(r.databaseId,e)}function KD(r){let e=qD(r);return e.length===4?Se.emptyPath():JD(e)}function Xf(r){return new Se(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function JD(r){return te(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function pw(r,e,t){return{name:Ru(r,e),fields:t.value.mapValue.fields}}function DS(r,e,t){let n=si(r,e.name),s=Ut(e.updateTime),i=e.createTime?Ut(e.createTime):Ce.min(),a=new bt({mapValue:{fields:e.fields}}),o=vt.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function IS(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ce(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(te(h===void 0||typeof h=="string",58123),Ge.fromBase64String(h||"")):(te(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Ge.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?j.UNKNOWN:GD(l.code);return new X(h,l.message||"")})(a);t=new rh(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=si(r,n.document.name),i=Ut(n.document.updateTime),a=n.document.createTime?Ut(n.document.createTime):Ce.min(),o=new bt({mapValue:{fields:n.document.fields}}),c=vt.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new Ea(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=si(r,n.document),i=n.readTime?Ut(n.readTime):Ce.min(),a=vt.newNoDocument(s,i),o=n.removedTargetIds||[];t=new Ea([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=si(r,n.document),i=n.removedTargetIds||[];t=new Ea([],i,s,null)}else{if(!("filter"in e))return ce(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new $f(s,i),o=n.targetId;t=new nh(o,a)}}return t}function ih(r,e){let t;if(e instanceof zr)t={update:pw(r,e.key,e.value)};else if(e instanceof mi)t={delete:Ru(r,e.key)};else if(e instanceof In)t={update:pw(r,e.key,e.data),updateMask:RS(e.fieldMask)};else{if(!(e instanceof Ql))return ce(16599,{Lt:e.type});t={verify:Ru(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof fi)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof $r)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Kr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Jr)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof pi)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof gi)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw ce(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Gl(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ce(27497)})(r,e.precondition)),t}function Zf(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?Kt.updateTime(Ut(i.updateTime)):i.exists!==void 0?Kt.exists(i.exists):Kt.none()})(e.currentDocument):Kt.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)te(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new fi;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new $r(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new Kr(h)}else"increment"in o?c=new Jr(a,o.increment):"minimum"in o?c=new pi(a,o.minimum):"maximum"in o?c=new gi(a,o.maximum):ce(16584,{proto:o});let l=rt.fromServerFormat(o.fieldPath);return new Nf(l,c)})(r,s)):[];if(e.update){e.update.name;let s=si(r,e.update.name),i=new bt({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new Zt(l.map(h=>rt.fromServerFormat(h)))})(e.updateMask);return new In(s,i,a,t,n)}return new zr(s,i,t,n)}if(e.delete){let s=si(r,e.delete);return new mi(s,t)}if(e.verify){let s=si(r,e.verify);return new Ql(s,t)}return ce(1463,{proto:e})}function TS(r,e){return r&&r.length>0?(te(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Ut(s.updateTime):Ut(i);return a.isEqual(Ce.min())&&(a=Ut(i)),new kf(a,s.transformResults||[])})(t,e))):[]}function zD(r,e){return{documents:[$D(r,e.path)]}}function WD(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=$D(r,s);let i=(function(l){if(l.length!==0)return ZD(Le.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(m){return{field:Ba(m.field),direction:vS(m.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=Wf(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function QD(r){let e=KD(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){te(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let m=XD(d);return m instanceof Le&&Vm(m)?m.getFilters():[m]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(m=>(function(g){return new Ci(da(g.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(m))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let m;return m=typeof d=="object"?d.value:d,uB(m)?null:m})(t.limit));let c=null;t.startAt&&(c=(function(d){let m=!!d.before,I=d.values||[];return new pr(I,m)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let m=!d.before,I=d.values||[];return new pr(I,m)})(t.endAt)),VD(e,s,a,i,o,"F",c,l)}function bS(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ce(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function YD(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function XD(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=da(t.unaryFilter.field);return Ae.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=da(t.unaryFilter.field);return Ae.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=da(t.unaryFilter.field);return Ae.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=da(t.unaryFilter.field);return Ae.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ce(61313);default:return ce(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Ae.create(da(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ce(58110);default:return ce(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Le.create(t.compositeFilter.filters.map(n=>XD(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ce(1026)}})(t.compositeFilter.op))})(r):ce(30097,{filter:r})}function vS(r){return _S[r]}function AS(r){return yS[r]}function SS(r){return wS[r]}function Ba(r){return{fieldPath:r.canonicalString()}}function da(r){return rt.fromServerFormat(r.fieldPath)}function ZD(r){return r instanceof Ae?(function(t){if(t.op==="=="){if(Dt(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NAN"}};if(en(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Dt(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NOT_NAN"}};if(en(t.value))return{unaryFilter:{field:Ba(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ba(t.field),op:AS(t.op),value:t.value}}})(r):r instanceof Le?(function(t){let n=t.getFilters().map(s=>ZD(s));return n.length===1?n[0]:{compositeFilter:{op:SS(t.op),filters:n}}})(r):ce(54877,{filter:r})}function RS(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function eI(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function tI(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Pu(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function ah(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fB(r){return new zf(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var La=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new X(j.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Ge.fromBase64String(e),t)}catch(n){throw new X(j.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Ge.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(nc(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};jn._jsonSchemaVersion="firestore/bytes/1.0",jn._jsonSchema={type:et("string",jn._jsonSchemaVersion),bytes:et("string"),subtype:{...et("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fa=class{constructor(e){this.stringValue=e,this.value=Ve.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yi=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new X(j.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new rt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function nI(){return new yi(wa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ma=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var or=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new X(j.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new X(j.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ye(this._lat,e._lat)||ye(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(nc(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};or._jsonSchemaVersion="firestore/geoPoint/1.0",or._jsonSchema={type:et("string",or._jsonSchemaVersion),latitude:et("number"),longitude:et("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Va=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wi=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};wi.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Di=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};Di.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};yt.UNAUTHENTICATED=new yt(null),yt.GOOGLE_CREDENTIALS=new yt("google-credentials-uid"),yt.FIRST_PARTY=new yt("first-party-uid"),yt.MOCK_USER=new yt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ln=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ep=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},oh=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(yt.UNAUTHENTICATED))}shutdown(){}};var uh=class{constructor(e){this.Qt=e,this.currentUser=yt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new ln;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new ln,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{W("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(W("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new ln)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(W("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(te(typeof n.accessToken=="string",31837,{Gt:n}),new ep(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string",2055,{jt:e}),new yt(e)}},tp=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=yt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},np=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new tp(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(yt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},ch=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},lh=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Qt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){te(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return W("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,W("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{W("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):W("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new ch(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(te(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new ch(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function rI(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rp=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gw="ConnectivityMonitor",hh=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){W(gw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){W(gw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pl=null;function sp(){return Pl===null?Pl=(function(){return 268435456+Math.round(2147483648*Math.random())})():Pl++,"0x"+Pl.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cf="RestConnection",PS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},ip=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===zl?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=sp(),o=this.An(e,t.toUriEncodedString());W(Cf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=Ts(l);return this.dn(e,o,c,n,h).then(d=>(W(Cf,`Received RPC '${e}' ${a}: `,d),d),d=>{throw hn(Cf,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+eo})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=PS[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ap=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ot="WebChannelConnection",au=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},Bh=class r extends ip{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=ef();au(e,Zd.STAT_EVENT,t=>{t.stat===El.PROXY?W(Ot,"STAT_EVENT: detected buffering proxy"):t.stat===El.NOPROXY&&W(Ot,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=sp();return new Promise((o,c)=>{let l=new Yd;l.setWithCredentials(!0),l.listenOnce(Xd.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Zo.NO_ERROR:let d=l.getResponseJson();W(Ot,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case Zo.TIMEOUT:W(Ot,`RPC '${e}' ${a} timed out`),c(new X(j.DEADLINE_EXCEEDED,"Request time out"));break;case Zo.HTTP_ERROR:let m=l.getStatus();if(W(Ot,`RPC '${e}' ${a} failed with status:`,m,"response text:",l.getResponseText()),m>0){let I=l.getResponseJson();Array.isArray(I)&&(I=I[0]);let g=I?.error;if(g&&g.status&&g.message){let N=(function(J){let ne=J.toLowerCase().replace(/_/g,"-");return Object.values(j).indexOf(ne)>=0?ne:j.UNKNOWN})(g.status);c(new X(N,g.message))}else c(new X(j.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new X(j.UNAVAILABLE,"Connection failed."));break;default:ce(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{W(Ot,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);W(Ot,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=sp(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");W(Ot,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let d=!1,m=!1,I=new ap({mn:g=>{m?W(Ot,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(d||(W(Ot,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),W(Ot,`RPC '${e}' stream ${s} sending:`,g),h.send(g))},pn:()=>h.close()});return au(h,Zi.EventType.OPEN,()=>{m||(W(Ot,`RPC '${e}' stream ${s} transport opened.`),I.Dn())}),au(h,Zi.EventType.CLOSE,()=>{m||(m=!0,W(Ot,`RPC '${e}' stream ${s} transport closed`),I.Fn(),this.qn(h))}),au(h,Zi.EventType.ERROR,g=>{m||(m=!0,hn(Ot,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),I.Fn(new X(j.UNAVAILABLE,"The operation could not be completed")))}),au(h,Zi.EventType.MESSAGE,g=>{if(!m){let N=g.data[0];te(!!N,16349);let O=N,J=O?.error||O[0]?.error;if(J){W(Ot,`RPC '${e}' stream ${s} received error:`,J);let ne=J.status,Y=(function(ge){let R=tt[ge];if(R!==void 0)return GD(R)})(ne),oe=J.message;ne==="NOT_FOUND"&&oe.includes("database")&&oe.includes("does not exist")&&oe.includes(this.databaseId.database)&&hn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Y===void 0&&(Y=j.INTERNAL,oe="Unknown error status: "+ne+" with message "+J.message),m=!0,I.Fn(new X(Y,oe)),h.close()}else W(Ot,`RPC '${e}' stream ${s} received:`,N),I.On(N)}}),r.Nn(),setTimeout(()=>{I.Cn()},0),I}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return tf()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NS(r){return new Bh(r)}Bh.Bn=!1;var dh=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&W("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mw="PersistentStream",fh=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new dh(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===j.RESOURCE_EXHAUSTED?(Ze(t.toString()),Ze("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===j.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new X(j.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return W(mw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(W(mw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},op=class extends fh{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=IS(this.serializer,e),n=(function(i){if(!("targetChange"in i))return Ce.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?Ce.min():a.readTime?Ut(a.readTime):Ce.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=Xf(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=sr(c)?{pipelineQuery:YD(i,c)}:Hm(c)?{documents:zD(i,c)}:{query:WD(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=Qf(i,a.resumeToken);let l=Wf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(Ce.min())>0){o.readTime=ri(i,a.snapshotVersion.toTimestamp());let l=Wf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=bS(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=Xf(this.serializer),t.removeTarget=e,this.Pr(t)}},up=class extends fh{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return te(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){te(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=TS(e.writeResults,e.commitTime),n=Ut(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=Xf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>ih(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cp=class{},lp=class extends cp{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new X(j.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Yf(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new X(j.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Yf(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new X(j.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function kS(r,e,t,n){return new lp(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OS="ComponentProvider",Cw=new Map;function xS(r,e,t,n,s){return new vf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,rI(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ew={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},sI=41943040,$t=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};$t.DEFAULT_COLLECTION_PERCENTILE=10,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,$t.DEFAULT=new $t(sI,$t.DEFAULT_COLLECTION_PERCENTILE,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),$t.DISABLED=new $t(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};xt.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iI="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",ph=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hs(r){if(r.code!==j.FAILED_PRECONDITION||r.message!==iI)throw r;W("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var V=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ce(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt="SimpleDb",gh=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new ii(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new ln,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new ii(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=zm(n.target.error);this.$r.reject(new ii(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(W(Xt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Bp(t)}},Wr=class r{static delete(e){return W(Xt,"Removing database:",e),Ks(WB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Oc())return!1;if(r.Qr())return!0;let e=Ye(),t=r.qr(e),n=0<t&&t<10,s=aI(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(Ye())===12.2&&Ze("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(W(Xt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new ii(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new X(j.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new X(j.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new ii(e,a))},s.onupgradeneeded=i=>{W(Xt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{W(Xt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=gh.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),V.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(W(Xt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function aI(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var hp=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return Ks(this.Yr.delete())}},ii=class extends X{constructor(e,t){super(j.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function Bs(r){return r.name==="IndexedDbTransactionError"}var Bp=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(W(Xt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(W(Xt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Ks(n)}add(e){return W(Xt,"ADD",this.store.name,e,e),Ks(this.store.add(e))}get(e){return Ks(this.store.get(e)).next(t=>(t===void 0&&(t=null),W(Xt,"GET",this.store.name,e,t),t))}delete(e){return W(Xt,"DELETE",this.store.name,e),Ks(this.store.delete(e))}count(){return W(Xt,"COUNT",this.store.name),Ks(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new V((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new V((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){W(Xt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new V((n,s)=>{t.onerror=i=>{let a=zm(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new V((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new hp(o),l=t(o.primaryKey,o.value,c);if(l instanceof V){let h=l.catch(d=>(c.done(),V.reject(d)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>V.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function Ks(r){return new V((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=zm(n.target.error);t(s)}})}var _w=!1;function zm(r){let e=Wr.qr(Ye());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new X("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return _w||(_w=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yw="LruGarbageCollector",oI=1048576;function ww([r,e],[t,n]){let s=ye(r,t);return s===0?ye(e,n):s}var dp=class{constructor(e){this.ui=e,this.buffer=new Me(ww),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();ww(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},mh=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){W(yw,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Bs(t)?W(yw,"Ignoring IndexedDB error during garbage collection: ",t):await hs(t)}await this.Ti(3e5)})}},fp=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return V.resolve(xt.Lr);let n=new dp(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(W("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(Ew)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(W("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Ew):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(W("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,o=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),la()<=ve.DEBUG&&W("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function uI(r,e){return new fp(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LS="firestore.googleapis.com",Dw=!0,Ch=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new X(j.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=LS,this.ssl=Dw}else this.host=e.host,this.ssl=e.ssl??Dw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=sI;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<oI)throw new X(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(aD("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=rI(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new X(j.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new X(j.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new X(j.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new X(j.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},Wm=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ch({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new X(j.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new X(j.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ch(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new oh;switch(n.type){case"firstParty":return new np(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new X(j.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=Cw.get(t);n&&(W(OS,"Removing Datastore"),Cw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},ct=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ur(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(nc(t,r._jsonSchema))return new r(e,n||null,new se(Se.fromString(t.referencePath)))}};ct._jsonSchemaVersion="firestore/documentReference/1.0",ct._jsonSchema={type:et("string",ct._jsonSchemaVersion),referencePath:et("string")};var ur=class r extends Ii{constructor(e,t,n){super(e,t,to(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ct(this.firestore,null,new se(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function ac(r,e,...t){if(r=ze(r),iD("collection","path",e),r instanceof Wm){let n=Se.fromString(e,...t);return Ky(n),new ur(r,null,n)}{if(!(r instanceof ct||r instanceof ur))throw new X(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Se.fromString(e,...t));return Ky(n),new ur(r.firestore,null,n)}}function ki(r,e,...t){if(r=ze(r),arguments.length===1&&(e=_a.newId()),iD("doc","path",e),r instanceof Wm){let n=Se.fromString(e,...t);return $y(n),new ct(r,null,new se(n))}{if(!(r instanceof ct||r instanceof ur))throw new X(j.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Se.fromString(e,...t));return $y(n),new ct(r.firestore,r instanceof ur?r.converter:null,new se(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ga=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nn=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(nc(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new X(j.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};nn._jsonSchemaVersion="firestore/vectorValue/1.0",nn._jsonSchema={type:et("string",nn._jsonSchemaVersion),vectorValues:et("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FS=/^__.*__$/,pp=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new In(e,this.data,this.fieldMask,t,this.fieldTransforms):new zr(e,this.data,t,this.fieldTransforms)}},Eh=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new In(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function cI(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ce(40011,{dataSource:r})}}var gp=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return yh(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(cI(this.dataSource)&&FS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},mp=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||fB(e)}createContext(e,t,n,s=!1){return new gp({dataSource:e,methodName:t,targetDoc:n,path:rt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Qm(r){let e=r._freezeSettings(),t=fB(r._databaseId);return new mp(r._databaseId,!!e.ignoreUndefinedProperties,t)}function lI(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Ym("Data must be an object, but it was:",a,n);let o=fI(n,a),c,l;if(i.merge)c=new Zt(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let m=gr(e,d,t);if(!a.contains(m))throw new X(j.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);mI(h,m)||h.push(m)}c=new Zt(h),l=a.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,l=a.fieldTransforms;return new pp(new bt(o),c,l)}var _h=class r extends Ma{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function hI(r,e,t,n){let s=r.createContext(1,e,t);Ym("Data must be an object, but it was:",s,n);let i=[],a=bt.empty();cs(n,(c,l)=>{let h=Xm(e,c,t);l=ze(l);let d=s.childContextForFieldPath(h);if(l instanceof _h)i.push(h);else{let m=Qr(l,d);m!=null&&(i.push(h),a.set(h,m))}});let o=new Zt(i);return new Eh(a,o,s.fieldTransforms)}function BI(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[gr(e,n,t)],c=[s];if(i.length%2!=0)throw new X(j.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)o.push(gr(e,i[m])),c.push(i[m+1]);let l=[],h=bt.empty();for(let m=o.length-1;m>=0;--m)if(!mI(l,o[m])){let I=o[m],g=c[m];g=ze(g);let N=a.childContextForFieldPath(I);if(g instanceof _h)l.push(I);else{let O=Qr(g,N);O!=null&&(l.push(I),h.set(I,O))}}let d=new Zt(l);return new Eh(h,d,a.fieldTransforms)}function dI(r,e,t,n=!1){return Qr(t,r.createContext(n?4:3,e))}function Qr(r,e,t){if(gI(r=ze(r)))return Ym("Unsupported field value:",e,r),fI(r,e);if(r instanceof Ma)return(function(s,i){if(!cI(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=Qr(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=ze(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return hB(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=je.fromDate(s);return{timestampValue:ri(i.serializer,o)}}if(s instanceof je){let o=new je(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ri(i.serializer,o)}}if(pI(s)){let o=je.fromInstant(s),c=new je(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:ri(i.serializer,c)}}if(s instanceof or)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof jn)return s.subtype===0?{bytesValue:Qf(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[va]:{bytesValue:Qf(c,Ge.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof ct){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Jm(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof nn)return(function(c,l){let h=c instanceof nn?c.toArray():c;return{mapValue:{fields:{[cB]:{stringValue:lB},[hi]:{arrayValue:{values:h.map(m=>{if(typeof m!="number")throw l.createError("VectorValues must only contain numeric values.");return Mm(l.serializer,m)})}}}}}})(s,i);if(s instanceof Ga)return(function(c){return{mapValue:{fields:{[Mn]:{mapValue:{fields:{[Ta]:{stringValue:c.pattern},[ba]:{stringValue:c.options}}}}}}}})(s);if(s instanceof xa)return(function(c){return{mapValue:{fields:{[Bi]:{stringValue:c.value}}}}})(s);if(s instanceof Va)return(function(c){return{mapValue:{fields:{[ls]:ma(c.value)}}}})(s);if(s instanceof Fa)return(function(c){return{mapValue:{fields:{[Br]:{stringValue:c.stringValue}}}}})(s);if(s instanceof La)return(function(c){return{mapValue:{fields:{[ar]:{mapValue:{fields:{[Du]:ma(c.seconds),[Iu]:ma(c.increment)}}}}}}})(s);if(s instanceof Di)return(function(){return{mapValue:{fields:{[xm]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof wi)return(function(){return{mapValue:{fields:{[sc]:{nullValue:"NULL_VALUE"}}}}})();if(tI(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${tc(s)}`)})(r,e)}function fI(r,e){let t={};return sD(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):cs(r,(n,s)=>{let i=Qr(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function pI(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function gI(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof je||r instanceof or||r instanceof jn||r instanceof ct||r instanceof Ma||r instanceof nn||r instanceof Di||r instanceof wi||r instanceof Va||r instanceof Fa||r instanceof Ga||r instanceof xa||r instanceof La||pI(r)||tI(r))}function Ym(r,e,t){if(!gI(t)||!ec(t)){let n=tc(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function gr(r,e,t){if((e=ze(e))instanceof yi)return e._internalPath;if(typeof e=="string")return Xm(r,e);throw yh("Field path arguments must be of type string or ",r,!1,void 0,t)}var MS=new RegExp("[~\\*/\\[\\]]");function Xm(r,e,t){if(e.search(MS)>=0)throw yh(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new yi(...e.split("."))._internalPath}catch{throw yh(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function yh(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new X(j.INVALID_ARGUMENT,o+r+c)}function mI(r,e){return r.some(t=>t.isEqual(e))}function VS(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=bt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&ec(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=Qr(a,t)??void 0),o&&n.set(rt.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(rD(n,(a,o)=>[rt.fromServerFormat(o),a!==void 0?Qr(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GS(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!ec(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function CI(r){return new nn(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function re(r){let e;return r instanceof qn?r:(e=ec(r)?jS(r):r instanceof Array?qS(r):EI(r,void 0),e)}function Ef(r){if(r instanceof qn)return r;if(r instanceof nn)return Nu(r);if(Array.isArray(r))return Nu(CI(r));throw new Error("Unsupported value: "+typeof r)}function pB(r){return dD(r)?US(r):re(r)}var qn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new q("add",[this,re(e)],"add")}asBoolean(){if(this instanceof Xr)return this;if(this instanceof Ti)return new Dh(this);if(this instanceof Yr)return new _p(this);if(this instanceof q)return new wh(this);throw new X("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new q("subtract",[this,re(e)],"subtract")}multiply(e){return new q("multiply",[this,re(e)],"multiply")}divide(e){return new q("divide",[this,re(e)],"divide")}mod(e){return new q("mod",[this,re(e)],"mod")}equal(e){return new q("equal",[this,re(e)],"equal").asBoolean()}notEqual(e){return new q("not_equal",[this,re(e)],"notEqual").asBoolean()}lessThan(e){return new q("less_than",[this,re(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new q("less_than_or_equal",[this,re(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new q("greater_than",[this,re(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new q("greater_than_or_equal",[this,re(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>re(s));return new q("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new q("array_contains",[this,re(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Xs(e.map(re),"arrayContainsAll"):e;return new q("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Xs(e.map(re),"arrayContainsAny"):e;return new q("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new q("array_reverse",[this])}arrayLength(){return new q("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Xs(e.map(re),"equalAny"):e;return new q("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Xs(e.map(re),"notEqualAny"):e;return new q("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new q("exists",[this],"exists").asBoolean()}charLength(){return new q("char_length",[this],"charLength")}like(e){return new q("like",[this,re(e)],"like").asBoolean()}regexContains(e){return new q("regex_contains",[this,re(e)],"regexContains").asBoolean()}regexFind(e){return new q("regex_find",[this,re(e)],"regexFind")}regexFindAll(e){return new q("regex_find_all",[this,re(e)],"regexFindAll")}regexMatch(e){return new q("regex_match",[this,re(e)],"regexMatch").asBoolean()}stringContains(e){return new q("string_contains",[this,re(e)],"stringContains").asBoolean()}startsWith(e){return new q("starts_with",[this,re(e)],"startsWith").asBoolean()}endsWith(e){return new q("ends_with",[this,re(e)],"endsWith").asBoolean()}toLower(){return new q("to_lower",[this],"toLower")}toUpper(){return new q("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(re(e)),new q("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(re(e)),new q("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(re(e)),new q("rtrim",t,"rtrim")}type(){return new q("type",[this])}isType(e){return new q("is_type",[this,Nu(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(re);return new q("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new q("string_index_of",[this,re(e)],"stringIndexOf")}stringRepeat(e){return new q("string_repeat",[this,re(e)],"stringRepeat")}stringReplaceAll(e,t){return new q("string_replace_all",[this,re(e),re(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new q("string_replace_one",[this,re(e),re(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(re);return new q("concat",[this,...n],"concat")}reverse(){return new q("reverse",[this],"reverse")}arrayFilter(e,t){return new q("array_filter",[this,re(e),t],"arrayFilter")}arrayTransform(e,t){return new q("array_transform",[this,re(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new q("array_transform",[this,re(e),re(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,re(e)];return t!==void 0&&n.push(re(t)),new q("array_slice",n,"arraySlice")}arrayFirst(){return new q("array_first",[this],"arrayFirst")}arrayFirstN(e){return new q("array_first_n",[this,re(e)],"arrayFirstN")}arrayLast(){return new q("array_last",[this],"arrayLast")}arrayLastN(e){return new q("array_last_n",[this,re(e)],"arrayLastN")}arrayMaximum(){return new q("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new q("maximum_n",[this,re(e)],"arrayMaximumN")}arrayMinimum(){return new q("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new q("minimum_n",[this,re(e)],"arrayMinimumN")}arrayIndexOf(e){return new q("array_index_of",[this,re(e),re("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new q("array_index_of",[this,re(e),re("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new q("array_index_of_all",[this,re(e)],"arrayIndexOfAll")}byteLength(){return new q("byte_length",[this],"byteLength")}ceil(){return new q("ceil",[this])}floor(){return new q("floor",[this])}abs(){return new q("abs",[this])}exp(){return new q("exp",[this])}mapGet(e){return new q("map_get",[this,Nu(e)],"mapGet")}mapSet(e,t,...n){let s=[this,re(e),re(t),...n.map(re)];return new q("map_set",s,"mapSet")}mapKeys(){return new q("map_keys",[this],"mapKeys")}mapValues(){return new q("map_values",[this],"mapValues")}mapEntries(){return new q("map_entries",[this],"mapEntries")}getField(e){return new q("get_field",[this,re(e)],"get_field")}count(){return Yt._create("count",[this],"count")}sum(){return Yt._create("sum",[this],"sum")}average(){return Yt._create("average",[this],"average")}minimum(){return Yt._create("minimum",[this],"minimum")}maximum(){return Yt._create("maximum",[this],"maximum")}first(){return Yt._create("first",[this],"first")}last(){return Yt._create("last",[this],"last")}arrayAgg(){return Yt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Yt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Yt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new q("maximum",[this,...n.map(re)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new q("minimum",[this,...n.map(re)],"minimum")}vectorLength(){return new q("vector_length",[this],"vectorLength")}cosineDistance(e){return new q("cosine_distance",[this,Ef(e)],"cosineDistance")}dotProduct(e){return new q("dot_product",[this,Ef(e)],"dotProduct")}euclideanDistance(e){return new q("euclidean_distance",[this,Ef(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new q("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new q("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new q("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new q("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new q("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new q("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new q("timestamp_add",[this,re(e),re(t)],"timestampAdd")}timestampSubtract(e,t){return new q("timestamp_subtract",[this,re(e),re(t)],"timestampSubtract")}timestampDiff(e,t){return new q("timestamp_diff",[this,pB(e),re(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,re(e)];return t&&n.push(re(t)),new q("timestamp_extract",n,"timestampExtract")}documentId(){return new q("document_id",[this],"documentId")}parent(){return new q("parent",[this],"parent")}substring(e,t){let n=re(e);return new q("substring",t===void 0?[this,n]:[this,n,re(t)],"substring")}arrayGet(e){return new q("array_get",[this,re(e)],"arrayGet")}isError(){return new q("is_error",[this],"isError").asBoolean()}ifError(e){let t=new q("if_error",[this,re(e)],"ifError");return e instanceof Xr?t.asBoolean():t}isAbsent(){return new q("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new q("map_remove",[this,re(e)],"mapRemove")}mapMerge(e,...t){let n=re(e),s=t.map(re);return new q("map_merge",[this,n,...s],"mapMerge")}pow(e){return new q("pow",[this,re(e)])}trunc(e){return e===void 0?new q("trunc",[this]):new q("trunc",[this,re(e)],"trunc")}round(e){return e===void 0?new q("round",[this]):new q("round",[this,re(e)],"round")}collectionId(){return new q("collection_id",[this])}length(){return new q("length",[this])}ln(){return new q("ln",[this])}sqrt(){return new q("sqrt",[this])}stringReverse(){return new q("string_reverse",[this])}ifAbsent(e){return new q("if_absent",[this,re(e)],"ifAbsent")}ifNull(e){return new q("if_null",[this,re(e)],"ifNull")}coalesce(e,...t){return new q("coalesce",[this,re(e),...t.map(re)],"coalesce")}join(e){return new q("join",[this,re(e)],"join")}log10(){return new q("log10",[this])}arraySum(){return new q("sum",[this])}split(e){return new q("split",[this,re(e)])}timestampTruncate(e,t){let n=[this,re(e)];return t&&n.push(re(t)),new q("timestamp_trunc",n)}ascending(){return $S(this)}descending(){return KS(this)}as(e){return new Ep(this,e,"as")}},Yt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new Cp(this,e,"as")}over(e){return new wp(this.name,this.params,new yp(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},Cp=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},Ep=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Xs=class extends qn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Yr=class extends qn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new q("geo_distance",[this,re(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function US(r){return HS(r,"field")}function HS(r,e){return new Yr(typeof r=="string"?wa===r?nI()._internalPath:gr("field",r):r._internalPath,e)}var Ti=class r extends qn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return te(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,GS(this._protoValue)||(this._protoValue=Qr(this.value,e))}};function Nu(r,e){return EI(r,"constant")}function EI(r,e){let t=new Ti(r,e);return typeof r=="boolean"?new Dh(t):t}var q=class extends qn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Mt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Xr=class r extends qn{get _methodName(){return this._expr._methodName}countIf(){return Yt._create("count_if",[this],"countIf")}not(){return new q("not",[this],"not").asBoolean()}conditional(e,t){return new q("conditional",[this,e,t],"conditional")}ifError(e){let t=re(e),n=new q("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},wh=class extends Xr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},Dh=class extends Xr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},_p=class extends Xr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function jS(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Nu(n)),t.push(re(s))}return new q("map",t,"map")}function qS(r){return(function(t,n){return new q("array",t.map(s=>re(s)),n)})(r,"array")}function $S(r){return new ku(pB(r),"ascending","ascending")}function KS(r){return new ku(pB(r),"descending","descending")}var ku=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:ah(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function _f(r){return r instanceof qn}var yp=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(pB),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(_f(t.preceding)&&t.preceding._readUserData(e),_f(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=ah(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return hB(e,t);if(dD(t))return ah(t);if(_f(t))return t._toProto(e);throw new X("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},wp=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new Dp(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},Dp=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ht=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Ih=class extends Ht{get _name(){return"add_fields"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.fields)]}}_readUserData(e){super._readUserData(e),es(this.fields,e)}};var Th=class extends Ht{get _name(){return"aggregate"}get _optionsUtil(){return new Mt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.accumulators),Pu(e,this.groups)]}}_readUserData(e){super._readUserData(e),es(this.groups,e),es(this.accumulators,e)}},bh=class extends Ht{get _name(){return"distinct"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.groups)]}}_readUserData(e){super._readUserData(e),es(this.groups,e)}},bi=class extends Ht{get _name(){return"collection"}get _optionsUtil(){return new Mt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=JS(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},vi=class extends Ht{get _name(){return"collection_group"}get _optionsUtil(){return new Mt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Ua=class extends Ht{get _name(){return"database"}get _optionsUtil(){return new Mt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Ha=class extends Ht{get _name(){return"documents"}get _optionsUtil(){return new Mt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new X(j.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new X(j.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var ja=class extends Ht{get _name(){return"where"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),es(this.condition,e)}};var Zr=class extends Ht{get _name(){return"limit"}get _optionsUtil(){return new Mt({})}constructor(e,t){te(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[hB(e,this.limit)]}}},vh=class extends Ht{get _name(){return"offset"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[hB(e,this.offset)]}}},Ip=class extends Ht{get _name(){return"select"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.selections)]}}_readUserData(e){super._readUserData(e),es(this.selections,e)}},qa=class extends Ht{get _name(){return"sort"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),es(this.orderings,e)}};var Tp=class r extends Ht{get _name(){return"replace_with"}get _optionsUtil(){return new Mt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),ah(r.Si)]}}_readUserData(e){super._readUserData(e),es(this.map,e)}};Tp.Si="full_replace";function JS(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function es(r,e){return VS(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var Tt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return oc(this)}getPipelineCollectionGroup(){return Zm(this)}getPipelineCollectionId(){return _I(this)}getPipelineDocuments(){return Ah(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==bh.name&&s._name!==Th.name||(n="keyless"),s._name===Ip.name&&n==="exact"&&(n="augmented"),s._name===Ih.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return cr(this)}};function cr(r){let e=r.stages[0];return e instanceof bi||e instanceof vi||e instanceof Ua||e instanceof Ha?e._name:"unknown"}function oc(r){if(cr(r)==="collection")return r.stages[0].gi}function Zm(r){if(cr(r)==="collection_group")return r.stages[0].collectionId}function _I(r){switch(cr(r)){case"collection":return Se.fromString(oc(r)).lastSegment();case"collection_group":return Zm(r);default:return}}function Ah(r){if(cr(r)==="documents")return r.stages[0].yi}var k=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",dr)}static newValue(e){return en(e)?new r("NULL",dr):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):Vn(e)?new r("INT",e):Gn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):qr(e)?new r("ARRAY",e):Rf(e)?new r("VECTOR",e):ti(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function gu(r){if(!r.Li())return r.value}function yI(r){return r instanceof Xr?r._expr:r}function _e(r){if((r=yI(r))instanceof Yr)return new bp(r);if(r instanceof Ti)return new vp(r);if(r instanceof Xs)return new Ap(r);if(r instanceof q){if(r.name==="add")return new Sp(r);if(r.name==="subtract")return new Rp(r);if(r.name==="multiply")return new Pp(r);if(r.name==="divide")return new Np(r);if(r.name==="mod")return new kp(r);if(r.name==="and")return new Op(r);if(r.name==="equal")return new Jp(r);if(r.name==="not_equal")return new zp(r);if(r.name==="less_than")return new Wp(r);if(r.name==="less_than_or_equal")return new Qp(r);if(r.name==="greater_than")return new Yp(r);if(r.name==="greater_than_or_equal")return new Xp(r);if(r.name==="array_concat")return new Zp(r);if(r.name==="array_reverse")return new eg(r);if(r.name==="array_contains")return new tg(r);if(r.name==="array_contains_all")return new ng(r);if(r.name==="array_contains_any")return new rg(r);if(r.name==="array_length")return new sg(r);if(r.name==="array_element")return new ig(r);if(r.name==="equal_any")return new Sh(r);if(r.name==="not_equal_any")return new Fp(r);if(r.name==="is_nan")return new Mp(r);if(r.name==="is_not_nan")return new Vp(r);if(r.name==="is_null")return new Gp(r);if(r.name==="is_not_null")return new Up(r);if(r.name==="is_error")return new Hp(r);if(r.name==="exists")return new jp(r);if(r.name==="not")return new $a(r);if(r.name==="or")return new xp(r);if(r.name==="xor")return new Lp(r);if(r.name==="conditional")return new qp(r);if(r.name==="maximum")return new $p(r);if(r.name==="minimum")return new Kp(r);if(r.name==="reverse")return new ag(r);if(r.name==="replace_first")return new og(r);if(r.name==="replace_all")return new ug(r);if(r.name==="char_length")return new cg(r);if(r.name==="byte_length")return new lg(r);if(r.name==="like")return new hg(r);if(r.name==="regex_contains")return new Bg(r);if(r.name==="regex_match")return new dg(r);if(r.name==="string_contains")return new fg(r);if(r.name==="starts_with")return new pg(r);if(r.name==="ends_with")return new gg(r);if(r.name==="to_lower")return new mg(r);if(r.name==="to_upper")return new Cg(r);if(r.name==="trim")return new Eg(r);if(r.name==="string_concat")return new _g(r);if(r.name==="map_get")return new yg(r);if(r.name==="cosine_distance")return new wg(r);if(r.name==="dot_product")return new Dg(r);if(r.name==="euclidean_distance")return new Ig(r);if(r.name==="vector_length")return new Tg(r);if(r.name==="unix_micros_to_timestamp")return new bg(r);if(r.name==="timestamp_to_unix_micros")return new Sg(r);if(r.name==="unix_millis_to_timestamp")return new vg(r);if(r.name==="timestamp_to_unix_millis")return new Rg(r);if(r.name==="unix_seconds_to_timestamp")return new Ag(r);if(r.name==="timestamp_to_unix_seconds")return new Pg(r);if(r.name==="timestamp_add")return new Ng(r);if(r.name==="timestamp_subtract")return new kg(r)}throw new Error(`Unknown Expr : ${r}`)}var bp=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===wa)return k.newValue({referenceValue:Ru(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return k.newValue({timestampValue:Gl(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return k.newValue({timestampValue:Gl(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?oB(n)?k.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Gl(i.serializer,Ce.fromTimestamp(Da(a)))};if(i.serverTimestampBehavior==="previous"){let o=rc(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):k.newValue(n):k.Ni()}},vp=class{constructor(e){this.expr=e}evaluate(e,t){return k.newValue(this.expr._getValue())}},Ap=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>_e(s).evaluate(e,t));return n.some(s=>s.Li())?k.Mi():k.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function At(r){return Gn(r)?Number(r.doubleValue):Number(r.integerValue)}function $n(r){return BigInt(r.integerValue)}var zS=BigInt("0x7fffffffffffffff"),WS=-BigInt("0x8000000000000000"),Ai=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length>=2,24778);let n=_e(this.expr.params[0]).evaluate(e,t),s=_e(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=_e(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return k.Mi();if(e.$i()||t.$i())return k.Bi();let n=e.value,s=t.value;if(!Gn(n)&&!Vn(n)||!Gn(s)&&!Vn(s))return k.Mi();if(Gn(n)||Gn(s)){let i=this.ki(n,s);return i?k.newValue(i):k.Mi()}if(Vn(n)&&Vn(s)){let i=this.Qi(n,s);return i===void 0?k.Mi():typeof i=="number"?k.newValue({doubleValue:i}):i<WS||i>zS?k.Mi():k.newValue({integerValue:`${i}`})}return k.Mi()}};function mr(r,e){return st(r)!==st(e)?"TYPE_MISMATCH":Dt(r)||Dt(e)?"NOT_EQ":en(r)&&en(e)?"EQ":en(r)||en(e)?"NULL":qr(r)&&qr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(mr(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ce(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):Rf(r)&&Rf(e)||ti(r)&&ti(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(li(i)!==li(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(mr(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Bn(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var Sp=class extends Ai{Qi(e,t){return $n(e)+$n(t)}ki(e,t){return{doubleValue:At(e)+At(t)}}},Rp=class extends Ai{constructor(e){super(e),this.expr=e}Qi(e,t){return $n(e)-$n(t)}ki(e,t){return{doubleValue:At(e)-At(t)}}},Pp=class extends Ai{constructor(e){super(e),this.expr=e}Qi(e,t){return $n(e)*$n(t)}ki(e,t){return{doubleValue:At(e)*At(t)}}},Np=class extends Ai{constructor(e){super(e),this.expr=e}Qi(e,t){let n=$n(t);if(n!==BigInt(0))return $n(e)/n}ki(e,t){let n=At(t);return n===0?{doubleValue:Ia(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:At(e)/n}}},kp=class extends Ai{constructor(e){super(e),this.expr=e}Qi(e,t){let n=$n(t);if(n!==BigInt(0))return $n(e)%n}ki(e,t){let n=At(t);if(n!==0)return{doubleValue:At(e)%n}}},Op=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=_e(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return k.newValue(wt);break;case"NULL":s=!0;break;default:n=!0}}return n?k.Mi():s?k.Bi():k.newValue(Jt)}},$a=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,9634);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return k.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return k.Bi();default:return k.Mi()}}},xp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=_e(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return k.newValue(Jt);break;case"NULL":s=!0;break;default:n=!0}}return n?k.Mi():s?k.Bi():k.newValue(wt)}},Lp=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=_e(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return k.Mi()}}return s?k.Bi():k.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},Sh=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,55094);let n=!1,s=_e(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return k.Mi()}let i=_e(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();for(let a of i.value?.arrayValue?.values??[])switch(en(s.value)&&en(a)?"EQ":mr(s.value,a)){case"EQ":return k.newValue(Jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ce(44608,{value:s.value,candidate:a})}return n?k.Bi():k.newValue(wt)}},Fp=class{constructor(e){this.expr=e}evaluate(e,t){return new $a(new q("not",[new q("equal_any",this.expr.params)])).evaluate(e,t)}},Mp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,23322);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return k.newValue(wt);case"DOUBLE":return k.newValue({booleanValue:isNaN(At(n.value))});case"NULL":return k.Bi();default:return k.Mi()}}},Vp=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,50406),new $a(new q("not",[new q("is_nan",this.expr.params)])).evaluate(e,t)}},Gp=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,23123),_e(this.expr.params[0]).evaluate(e,t).type){case"NULL":return k.newValue(Jt);case"UNSET":case"ERROR":return k.Mi();default:return k.newValue(wt)}}},Up=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,23167),new $a(new q("not",[new q("is_null",this.expr.params)])).evaluate(e,t)}},Hp=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,5228),_e(this.expr.params[0]).evaluate(e,t).type==="ERROR"?k.newValue(Jt):k.newValue(wt)}},jp=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,6877),_e(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return k.Mi();case"UNSET":return k.newValue(wt);default:return k.newValue(Jt)}}},qp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,11706);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?_e(this.expr.params[1]).evaluate(e,t):_e(this.expr.params[2]).evaluate(e,t);case"NULL":return _e(this.expr.params[2]).evaluate(e,t);default:return k.Mi()}}},$p=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>_e(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ft(i.value,s.value)>0?i:s}return s===void 0?k.Bi():s}},Kp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>_e(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ft(i.value,s.value)<0?i:s}return s===void 0?k.Bi():s}},ts=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return k.Mi()}let s=_e(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return k.Mi()}return this.Wi(n,s)}},Jp=class extends ts{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return k.newValue(Jt);if(e.$i()||t.$i()||Dt(e.value)||Dt(t.value)||st(e.value)!==st(t.value))return k.newValue(wt);switch(mr(e.value,t.value)){case"EQ":return k.newValue(Jt);case"NOT_EQ":return k.newValue(wt);case"NULL":return k.Bi();default:ce(44615,{left:e,right:t})}}},zp=class extends ts{constructor(e){super(e),this.expr=e}Wi(e,t){switch(mr(e.value,t.value)){case"EQ":return k.newValue(wt);case"NOT_EQ":case"TYPE_MISMATCH":return k.newValue(Jt);case"NULL":return k.Bi();default:ce(44614,{left:e,right:t})}}},Wp=class extends ts{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||Dt(e.value)||Dt(t.value)?k.newValue(wt):k.newValue({booleanValue:Ft(e.value,t.value)<0})}},Qp=class extends ts{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||Dt(e.value)||Dt(t.value)?k.newValue(wt):mr(e.value,t.value)==="EQ"?k.newValue(Jt):k.newValue({booleanValue:Ft(e.value,t.value)<0})}},Yp=class extends ts{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||Dt(e.value)||Dt(t.value)?k.newValue(wt):k.newValue({booleanValue:Ft(e.value,t.value)>0})}},Xp=class extends ts{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||Dt(e.value)||Dt(t.value)?k.newValue(wt):mr(e.value,t.value)==="EQ"?k.newValue(Jt):k.newValue({booleanValue:Ft(e.value,t.value)>0})}},Zp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},eg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,216);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return k.newValue({arrayValue:{values:[...s].reverse()}})}default:return k.Mi()}}},tg=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===2,52884),new Sh(new q("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},ng=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,1392);let n=!1,s=_e(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}let i=_e(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(en(c)&&en(h)?"EQ":mr(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ce(44613,{value:h,search:c})}if(l)break}if(!l)return k.newValue(wt)}return k.newValue(Jt)}},rg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,2680);let n=!1,s=_e(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}let i=_e(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(en(c)&&en(l)?"EQ":mr(c,l)){case"EQ":return k.newValue(Jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ce(60403,{value:c,search:l})}return n?k.Bi():k.newValue(wt)}},sg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,38605);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"ARRAY":return k.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return k.Mi()}}},ig=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ag=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1508);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Ge.fromBase64String(s).toUint8Array();return i.reverse(),k.newValue({bytesValue:Ge.fromUint8Array(i).toBase64()})}return k.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return k.newValue({stringValue:a.join("")})}default:return k.Mi()}}},og=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ug=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},cg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,19400);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?k.Mi():k.newValue({integerValue:s})}default:return k.Mi()}}},lg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,8486);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?k.newValue({integerValue:Ge.fromBase64String(s).toUint8Array().length}):k.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?k.Mi():k.newValue({integerValue:s})}case"NULL":return k.Bi();default:return k.Mi()}}},ns=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=_e(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return k.Mi()}let i=_e(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return k.Mi()}return n?k.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},hg=class extends ns{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=Sl.compile(n);return k.newValue({booleanValue:s.matches(e)})}catch(n){return hn(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),k.Mi()}}},Bg=class extends ns{Gi(e,t){try{let n=Sl.compile(t);return k.newValue({booleanValue:n.test(e)})}catch{return hn(`Invalid regex pattern found in regex_contains: ${t}, returning error`),k.Mi()}}},dg=class extends ns{Gi(e,t){try{return k.newValue({booleanValue:Sl.compile(t).matches(e)})}catch{return hn(`Invalid regex pattern found in regex_match: ${t}, returning error`),k.Mi()}}},fg=class extends ns{Gi(e,t){return k.newValue({booleanValue:e.includes(t)})}},pg=class extends ns{Gi(e,t){return k.newValue({booleanValue:e.startsWith(t)})}},gg=class extends ns{Gi(e,t){return k.newValue({booleanValue:e.endsWith(t)})}},mg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,29079);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return k.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return k.Bi();default:return k.Mi()}}},Cg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,60487);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return k.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return k.Bi();default:return k.Mi()}}},Eg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,28544);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return k.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return k.Bi();default:return k.Mi()}}},_g=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>_e(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return k.Mi()}return i?k.Bi():k.newValue({stringValue:s})}},yg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,4483);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return k.Ni();case"MAP":break;default:return k.Mi()}let s=_e(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return k.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?k.Ni():k.newValue(i)}},Ou=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=_e(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return k.Mi()}let i=_e(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let a=Pf(s.value),o=Pf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return k.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?k.Mi():k.newValue({doubleValue:c})}},wg=class extends Ou{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!fr(n[l])||!fr(s[l]))return;let h=At(n[l]),d=At(s[l]);i+=h*d,a+=h*h,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},Dg=class extends Ou{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!fr(n[a])||!fr(s[a]))return;i+=At(n[a])*At(s[a])}return i}},Ig=class extends Ou{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!fr(n[a])||!fr(s[a]))return;let o=At(n[a]),c=At(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},Tg=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,39044);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Pf(n.value);return k.newValue({integerValue:s?.values?.length??0})}case"NULL":return k.Bi();default:return k.Mi()}}},xu=BigInt(-62135596800),Lu=BigInt(253402300799),Rh=BigInt(1e3),Gr=BigInt(1e6),QS=xu*Rh,YS=Lu*Rh+BigInt(999),XS=xu*Gr,ZS=Lu*Gr+BigInt(999999);function eC(r){return r>=XS&&r<=ZS}function wI(r){return r>=xu&&r<=Lu}function Fu(r,e){let t=BigInt(r);return!(t<xu||t>Lu)&&!(e<0||e>=1e9)&&(t!==xu||e===0)&&!(t===Lu&&e>999999999)}function DI(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function tC(r){return BigInt(r.seconds)*Gr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Mu=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return k.Bi();default:return k.Mi()}}},bg=class extends Mu{toTimestamp(e){if(!eC(e))return k.Mi();let t=Number(e/Gr),n=Number(e%Gr*BigInt(1e3)),s=DI(t,n);return t=s.seconds,n=s.nanos,Fu(t,n)?k.newValue({timestampValue:{seconds:t,nanos:n}}):k.Mi()}},vg=class extends Mu{toTimestamp(e){if(!(function(a){return a>=QS&&a<=YS})(e))return k.Mi();let t=Number(e/Rh),n=Number(e%Rh*BigInt(1e6)),s=DI(t,n);return t=s.seconds,n=s.nanos,Fu(t,n)?k.newValue({timestampValue:{seconds:t,nanos:n}}):k.Mi()}},Ag=class extends Mu{toTimestamp(e){if(!wI(e))return k.Mi();let t=Number(e);return k.newValue({timestampValue:{seconds:t,nanos:0}})}},Vu=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=_e(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return k.Bi();default:return k.Mi()}let s=Km(n.value.timestampValue);return Fu(s.seconds,s.nanoseconds)?this.zi(s):k.Mi()}},Sg=class extends Vu{zi(e){let t=tC(e);return eC(t)?k.newValue({integerValue:`${t.toString()}`}):k.Mi()}},Rg=class extends Vu{zi(e){let t=tC(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?k.newValue({integerValue:n.toString()}):k.newValue({integerValue:(n-BigInt(1)).toString()})}},Pg=class extends Vu{zi(e){let t=BigInt(e.seconds);return wI(t)?k.newValue({integerValue:t.toString()}):k.Mi()}},Ph=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=_e(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return k.Mi()}let i=_e(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(ne){switch(ne){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return k.Mi();break;case"NULL":n=!0;break;default:return k.Mi()}let o=_e(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return k.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return k.Mi()}catch(J){return hn(`Error during timestamp arithmetic: ${J}`),k.Mi()}let h=Km(s.value.timestampValue);if(!Fu(h.seconds,h.nanoseconds))return k.Mi();let d=tC(h),m=this.Ji(d,l);if(!eC(m))return k.Mi();let I=Number(m/Gr),g=m%Gr,N=Number((g<0?g+Gr:g)*BigInt(1e3)),O=g<0?I-1:I;return Fu(O,N)?k.newValue({timestampValue:{seconds:O,nanos:N}}):k.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Ng=class extends Ph{Ji(e,t){return e+t}},kg=class extends Ph{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gu(r){if((r=yI(r))instanceof Yr)return`fld(${r.fieldName})`;if(r instanceof Ti)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof ct?`ref(${t.path})`:t instanceof nn?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof q)return`fn(${r.name},[${r.params.map(Gu).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Gu).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function eR(r){if(r instanceof Ih)return`${r._name}(${Nl(r.fields)})`;if(r instanceof Th){let e=`${r._name}(${Nl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Nl(r.groups)})`),e}if(r instanceof bh)return`${r._name}(${Nl(r.groups)})`;if(r instanceof bi)return`${r._name}(${r.gi})`;if(r instanceof vi)return`${r._name}(${r.collectionId})`;if(r instanceof Ua)return`${r._name}()`;if(r instanceof Ha)return`${r._name}(${r.yi.sort()})`;if(r instanceof ja)return`${r._name}(${Gu(r.condition)})`;if(r instanceof Zr)return`${r._name}(${r.limit})`;if(r instanceof qa)return`${r._name}(${(function(t){return t.map(n=>`${Gu(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Nl(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Gu(t)}`).join(",")}`}function lr(r){return r.stages.map(e=>eR(e)).join("|")}function II(r,e){return lr(r)===lr(e)}function Qe(r){return r instanceof Tt}function Iw(r){return Qe(r)?lr(r):fu(r)}function TI(r){return Qe(r)?lr(r):(function(t){return`${Zl(tn(t))}|lt:${t.limitType}`})(r)}function gB(r,e){return r instanceof Tt&&e instanceof Tt?II(r,e):!(r instanceof Tt&&!(e instanceof Tt)||!(r instanceof Tt)&&e instanceof Tt)&&lS(r,e)}function mB(r){return sr(r)?lr(r):Zl(r)}function nC(r,e){return r instanceof Tt&&e instanceof Tt?II(r,e):!(r instanceof Tt&&!(e instanceof Tt)||!(r instanceof Tt)&&e instanceof Tt)&&Um(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uu=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&iS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=du(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=du(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=jD();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=RD(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(Ce.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ie())}isEqual(e){return this.batchId===e.batchId&&ya(this.mutations,e.mutations,(t,n)=>sw(t,n))&&ya(this.baseMutations,e.baseMutations,(t,n)=>sw(t,n))}},Og=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){te(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return fS})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nh="";function Lt(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Tw(e)),e=tR(r.get(t),e);return Tw(e)}function tR(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case Nh:t+="";break;default:t+=i}}return t}function Tw(r){return r+Nh+""}function Un(r){let e=r.length;if(te(e>=2,64408,{path:r}),e===2)return te(r.charAt(0)===Nh&&r.charAt(1)==="",56145,{path:r}),Se.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(Nh,i);switch((a<0||a>t)&&ce(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:ce(61167,{path:r})}i=a+2}return new Se(n)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qs="remoteDocuments",uc="owner",sa="owner",Hu="mutationQueues",nR="userId",wn="mutations",bw="batchId",Zs="userMutationsIndex",vw=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ul(r,e){return[r,Lt(e)]}function bI(r,e,t){return[r,Lt(e),t]}var rR={},Ka="documentMutations",kh="remoteDocumentsV14",sR=["prefixPath","collectionGroup","readTime","documentId"],Hl="documentKeyIndex",iR=["prefixPath","collectionGroup","documentId"],vI="collectionGroupIndex",aR=["collectionGroup","readTime","prefixPath","documentId"],ju="remoteDocumentGlobal",xg="remoteDocumentGlobalKey",Ja="targets",AI="queryTargetsIndex",oR=["canonicalId","targetId"],za="targetDocuments",uR=["targetId","path"],rC="documentTargetsIndex",cR=["path","targetId"],Oh="targetGlobalKey",ai="targetGlobal",qu="collectionParents",lR=["collectionId","parent"],Wa="clientMetadata",hR="clientId",CB="bundles",BR="bundleId",EB="namedQueries",dR="name",sC="indexConfiguration",fR="indexId",Lg="collectionGroupIndex",pR="collectionGroup",mu="indexState",gR=["indexId","uid"],SI="sequenceNumberIndex",mR=["uid","sequenceNumber"],Cu="indexEntries",CR=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],RI="documentKeyIndex",ER=["indexId","uid","orderedDocumentKey"],_B="documentOverlays",_R=["userId","collectionPath","documentId"],Fg="collectionPathOverlayIndex",yR=["userId","collectionPath","largestBatchId"],PI="collectionGroupOverlayIndex",wR=["userId","collectionGroup","largestBatchId"],iC="globals",DR="name",NI=[Hu,wn,Ka,qs,Ja,uc,ai,za,Wa,ju,qu,CB,EB],IR=[...NI,_B],kI=[Hu,wn,Ka,kh,Ja,uc,ai,za,Wa,ju,qu,CB,EB,_B],OI=kI,aC=[...OI,sC,mu,Cu],TR=aC,xI=[...aC,iC],bR=xI;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LI(r,e,t){let n=r.store(wn),s=r.store(Ka),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,d,m)=>(o++,m.delete()));i.push(c.next(()=>{te(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let d=bI(e,h.key.path,t.batchId);i.push(s.delete(d)),l.push(h.key)}return V.waitFor(i).next(()=>l)}function xh(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw ce(14731);e=r.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $u=class extends ph{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function lt(r,e){let t=de(r);return Wr.Kr(t.Xi,e)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ku=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Si=class r{constructor(e,t,n,s,i=Ce.min(),a=Ce.min(),o=Ge.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lh=class{constructor(e){this.es=e}};function vR(r,e){let t;if(e.document)t=DS(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=se.fromSegments(e.noDocument.path),s=Pi(e.noDocument.readTime);t=vt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return ce(56709);{let n=se.fromSegments(e.unknownDocument.path),s=Pi(e.unknownDocument.version);t=vt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new je(s[0],s[1]);return Ce.fromTimestamp(i)})(e.readTime)),t}function Aw(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Fh(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:Ru(i,a.key),fields:a.data.value.mapValue.fields,updateTime:ri(i,a.version.toTimestamp()),createTime:ri(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Ri(e.version)};else{if(!e.isUnknownDocument())return ce(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Ri(e.version)}}return n}function Fh(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Ri(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Pi(r){let e=new je(r.seconds,r.nanoseconds);return Ce.fromTimestamp(e)}function Js(r,e){let t=(e.baseMutations||[]).map(i=>Zf(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>Zf(r.es,i)),s=je.fromMillis(e.localWriteTimeMs);return new Uu(e.batchId,s,t,n)}function hu(r,e){let t=Pi(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?Pi(e.lastLimboFreeSnapshotVersion):Ce.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;te((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(AR);return new Tt(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return te(o===1,1966,{count:o}),tn(to(KD(a.documents[0])))})(e.query):(function(a){return tn(QD(a))})(e.query),new Si(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,Ge.fromBase64String(e.resumeToken))}function FI(r,e){let t=Ri(e.snapshotVersion),n=Ri(e.lastLimboFreeSnapshotVersion),s;s=sr(e.target)?YD(r.es,e.target):Hm(e.target)?zD(r.es,e.target):WD(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:mB(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function MI(r){let e=QD({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?th(e,e.limit,"L"):e}function kl(r,e){return new Ku(e.largestBatchId,Zf(r.es,e.overlayMutation))}function Sw(r,e){let t=e.path.lastSegment();return[r,Lt(e.path.popLast()),t]}function Rw(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Ri(n.readTime),documentKey:Lt(n.documentKey.path),largestBatchId:n.largestBatchId}}function AR(r){switch(r.name){case"collection":return new bi(r.args[0].referenceValue,{});case"collection_group":return new vi(r.args[1].stringValue,{});case"database":return new Ua({});case"documents":return new Ha(r.args.map(e=>e.referenceValue),{});case"where":return new ja(Mg(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new Zr(typeof e=="number"?e:Number(e),{})}case"sort":return new qa(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new ku(Mg(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function Mg(r){return r.fieldReferenceValue?new Yr(gr("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new q(t.functionValue.name,t.functionValue.args?.map(Mg)||[])})(r):Ti._fromProto(r)}var Mh=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){te(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Or(e).oi({index:Zs,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=fa(e),a=Or(e);return a.add({}).next(o=>{te(typeof o=="number",49019);let c=new Uu(o,t,n,s),l=(function(I,g,N){let O=N.baseMutations.map(ne=>ih(I.es,ne)),J=N.mutations.map(ne=>ih(I.es,ne));return{userId:g,batchId:N.batchId,localWriteTimeMs:N.localWriteTime.toMillis(),baseMutations:O,mutations:J}})(this.serializer,this.userId,c),h=[],d=new Me((m,I)=>ye(m.canonicalString(),I.canonicalString()));for(let m of s){let I=bI(this.userId,m.key.path,o);d=d.add(m.key.path.popLast()),h.push(a.put(l)),h.push(i.put(I,rR))}return d.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),V.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return Or(e).get(t).next(n=>n?(te(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),Js(this.serializer,n)):null)}rs(e,t){return this.ts[t]?V.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return Or(e).oi({index:Zs,range:s},(a,o,c)=>{o.userId===this.userId&&(te(o.batchId>=n,47524,{ss:n}),i=Js(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=ei;return Or(e).oi({index:Zs,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,ei],[this.userId,Number.POSITIVE_INFINITY]);return Or(e).ni(Zs,t).next(n=>n.map(s=>Js(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Ul(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return fa(e).oi({range:s},(a,o,c)=>{let[l,h,d]=a,m=Un(h);if(l===this.userId&&t.path.isEqual(m))return Or(e).get(d).next(I=>{if(!I)throw ce(61480,{_s:a,batchId:d});te(I.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:I.userId,batchId:d}),i.push(Js(this.serializer,I))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Me(ye),s=[];return t.forEach(i=>{let a=Ul(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=fa(e).oi({range:o},(l,h,d)=>{let[m,I,g]=l,N=Un(I);m===this.userId&&i.path.isEqual(N)?n=n.add(g):d.done()});s.push(c)}),V.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Ul(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Me(ye);return fa(e).oi({range:a},(c,l,h)=>{let[d,m,I]=c,g=Un(m);d===this.userId&&n.isPrefixOf(g)?g.length===s&&(o=o.add(I)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(Or(e).get(i).next(a=>{if(a===null)throw ce(35274,{batchId:i});te(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(Js(this.serializer,a))}))}),V.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return LI(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),V.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return V.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return fa(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=Un(i[1]);s.push(c)}else o.done()}).next(()=>{te(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return VI(e,this.userId,t)}Es(e){return GI(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:ei,lastStreamToken:""})}};function VI(r,e,t){let n=Ul(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return fa(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,d,m]=o;h===e&&d===s&&(a=!0),l.done()}).next(()=>a)}function Or(r){return lt(r,wn)}function fa(r){return lt(r,Ka)}function GI(r){return lt(r,Hu)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vg=class{getBundleMetadata(e,t){return Pw(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:Pi(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return Pw(e).put((function(s){return{bundleId:s.id,createTime:Ri(Ut(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Nw(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:MI(i.bundledQuery),readTime:Pi(i.readTime)}})(n)})}saveNamedQuery(e,t){return Nw(e).put((function(s){return{name:s.name,readTime:Ri(Ut(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function Pw(r){return lt(r,CB)}function Nw(r){return lt(r,EB)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vh=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return ia(e).get(Sw(this.userId,t)).next(n=>n?kl(this.serializer,n):null)}getOverlays(e,t){let n=cn();return V.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=cn();return ia(e).oi((s,i)=>{let a=kl(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new Ku(t,a);s.push(this.hs(e,o))}),V.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(Lt(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(ia(e).si(Fg,o))}),V.waitFor(i)}getOverlaysForCollection(e,t,n){let s=cn(),i=Lt(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return ia(e).ni(Fg,a).next(o=>{for(let c of o){let l=kl(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=cn(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ia(e).oi({index:PI,range:o},(c,l,h)=>{let d=kl(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return ia(e).put((function(s,i,a){let[o,c,l]=Sw(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:ih(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function ia(r){return lt(r,_B)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gg=class{Ts(e){return lt(e,iC)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?Ge.fromUint8Array(n):Ge.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(qe(e.integerValue));else if("doubleValue"in e){let n=qe(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(Dn(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=ic(e);if(n===me.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===me.ge)this.Ss(e.mapValue,t);else if(n===me.me)this.As(t,999);else if(n===me.fe)this.As(t,7);else if(n===me.de){let s=e.mapValue?.fields,i=s?.[va],a=i?.bytesValue,o=Dn(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(Ge.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===me.Pe)this.vs(e.mapValue,t);else if(n===me.Ve)this.Ds(e.mapValue,t);else if(n===me.Ie)this.Cs(e.mapValue,t);else if(n===me.Re)this.Fs(e.mapValue,t);else if(n===me.Ae){let s=parseFloat(e.mapValue.fields[Br].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):ce(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Ia(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(qe(e.fields[ls].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=hr(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=hi,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(qe(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);se.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[ar].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[Bi]?.stringValue||"";t.ys(Dn(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[va]?.bytesValue||"";t.ys(Dn(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Mn]?.mapValue?.fields||{};s&&(t.Ls(s[Ta]?.stringValue||""),t.Ls(s[ba]?.stringValue||"")),this.gs(t)}};ir.$s=new ir;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aa=255;function SR(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function kw(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=SR(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var Ug=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=kw(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=kw(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(aa),this.Xs(255)}e_(){this.t_(aa),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===aa?(this.Xs(aa),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===aa?(this.t_(aa),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},Hg=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},jg=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},zs=class{constructor(){this.r_=new Ug,this.ascending=new Hg(this.r_),this.descending=new jg(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ws=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:jl(this.o_),directionalValue:jl(this.a_),orderedDocumentKey:jl(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function xr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=Ow(r.o_,e.o_),t!==0?t:(t=Ow(r.a_,e.a_),t!==0?t:se.comparator(r.__,e.__)))}function Ow(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function jl(r){return ZB()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function xw(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var Gh=class{constructor(e){this.E_=new Me((t,n)=>rt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(te(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=Hf(e);if(t!==void 0&&!this.R_(t))return!1;let n=js(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Me(rt.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new ni(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new ni(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new ni(n.field,n.dir==="asc"?0:1)));return new Ei(Ei.UNKNOWN_ID,this.collectionId,t,ka.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UI(r){if(te(r instanceof Ae||r instanceof Le,20012),r instanceof Ae){if(r instanceof Xl){let t=r.value.arrayValue?.values?.map(n=>Ae.create(r.field,"==",n))||[];return Le.create(t,"or")}return r}let e=r.filters.map(t=>UI(t));return Le.create(e,r.op)}function RR(r){if(r.getFilters().length===0)return[];let e=Kg(UI(r));return te(HI(e),7391),qg(e)||$g(e)?[e]:e.getFilters()}function qg(r){return r instanceof Ae}function $g(r){return r instanceof Le&&Vm(r)}function HI(r){return qg(r)||$g(r)||(function(t){if(t instanceof Le&&Of(t)){for(let n of t.getFilters())if(!qg(n)&&!$g(n))return!1;return!0}return!1})(r)}function Kg(r){if(te(r instanceof Ae||r instanceof Le,34018),r instanceof Ae)return r;if(r.filters.length===1)return Kg(r.filters[0]);let e=r.filters.map(n=>Kg(n)),t=Le.create(e,r.op);return t=Uh(t),HI(t)?t:(te(t instanceof Le,64498),te(Pa(t),40251),te(t.filters.length>1,57927),t.filters.reduce((n,s)=>oC(n,s)))}function oC(r,e){let t;return te(r instanceof Ae||r instanceof Le,38388),te(e instanceof Ae||e instanceof Le,25473),t=r instanceof Ae?e instanceof Ae?(function(s,i){return Le.create([s,i],"and")})(r,e):Lw(r,e):e instanceof Ae?Lw(e,r):(function(s,i){if(te(s.filters.length>0&&i.filters.length>0,48005),Pa(s)&&Pa(i))return OD(s,i.getFilters());let a=Of(s)?s:i,o=Of(s)?i:s,c=a.filters.map(l=>oC(l,o));return Le.create(c,"or")})(r,e),Uh(t)}function Lw(r,e){if(Pa(e))return OD(e,r.getFilters());{let t=e.filters.map(n=>oC(r,n));return Le.create(t,"or")}}function Uh(r){if(te(r instanceof Ae||r instanceof Le,11850),r instanceof Ae)return r;let e=r.getFilters();if(e.length===1)return Uh(e[0]);if(ND(r))return r;let t=e.map(s=>Uh(s)),n=[];return t.forEach(s=>{s instanceof Ae?n.push(s):s instanceof Le&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Le.create(n,r.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jg=class{constructor(){this.f_=new Ju}addToCollectionParentIndex(e,t){return this.f_.add(t),V.resolve()}getCollectionParents(e,t){return V.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return V.resolve()}deleteFieldIndex(e,t){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,t){return V.resolve()}getDocumentsMatchingTarget(e,t){return V.resolve(null)}getIndexType(e,t){return V.resolve(0)}getFieldIndexes(e,t){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,t){return V.resolve(fn.min())}getMinOffsetFromCollectionGroup(e,t){return V.resolve(fn.min())}updateCollectionGroup(e,t,n){return V.resolve()}updateIndexEntries(e,t){return V.resolve()}},Ju=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Me(Se.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Me(Se.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fw="IndexedDbIndexManager",Ol=new Uint8Array(0),zg=class{constructor(e,t){this.databaseId=t,this.m_=new Ju,this.p_=new Tn(n=>Zl(n),(n,s)=>Um(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:Lt(s)};return Mw(e).put(i)}return V.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[nD(t),""],!1,!0);return Mw(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(Un(a.parent))}return n})}addFieldIndex(e,t){let n=ou(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=ua(e);return i.next(o=>{a.put(Rw(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=ou(e),s=ua(e),i=oa(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=ou(e),n=oa(e),s=ua(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return V.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Gh(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=oa(e),s=!0,i=new Map;return V.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=Ie(),o=[];return V.forEach(i,(c,l)=>{W(Fw,`Using index ${(function(Y){return`id=${Y.indexId}|cg=${Y.collectionGroup}|f=${Y.fields.map(oe=>`${oe.fieldPath}:${oe.kind}`).join(",")}`})(c)} to execute ${Zl(t)}`);let h=(function(Y,oe){let De=Hf(oe);if(De===void 0)return null;for(let ge of eh(Y,De.fieldPath))switch(ge.op){case"array-contains-any":return ge.value.arrayValue.values||[];case"array-contains":return[ge.value]}return null})(l,c),d=(function(Y,oe){let De=new Map;for(let ge of js(oe))for(let R of eh(Y,ge.fieldPath))switch(R.op){case"==":case"in":De.set(ge.fieldPath.canonicalString(),R.value);break;case"not-in":case"!=":return De.set(ge.fieldPath.canonicalString(),R.value),Array.from(De.values())}return null})(l,c),m=(function(Y,oe){let De=[],ge=!0;for(let R of js(oe)){let v=R.kind===0?cw(Y,R.fieldPath,Y.startAt):lw(Y,R.fieldPath,Y.startAt);De.push(v.value),ge&&(ge=v.inclusive)}return new pr(De,ge)})(l,c),I=(function(Y,oe){let De=[],ge=!0;for(let R of js(oe)){let v=R.kind===0?lw(Y,R.fieldPath,Y.endAt):cw(Y,R.fieldPath,Y.endAt);De.push(v.value),ge&&(ge=v.inclusive)}return new pr(De,ge)})(l,c),g=this.w_(c,l,m),N=this.w_(c,l,I),O=this.b_(c,l,d),J=this.S_(c.indexId,h,g,m.inclusive,N,I.inclusive,O);return V.forEach(J,ne=>n.ii(ne,t.limit).next(Y=>{Y.forEach(oe=>{let De=se.fromSegments(oe.documentKey);a.has(De)||(a=a.add(De),o.push(De))})}))}).next(()=>o)}return V.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=RR(Le.create(e.filters,"and")).map(n=>qf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let d=0;d<c;++d){let m=t?this.x_(t[d/l]):Ol,I=this.v_(e,m,n[d%l],s),g=this.D_(e,m,i[d%l],a),N=o.map(O=>this.v_(e,m,O,!0));h.push(...this.createRange(I,g,N))}return h}v_(e,t,n,s){let i=new Ws(e,se.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new Ws(e,se.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Gh(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return V.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new Me(rt.comparator),h=!1;for(let d of c.filters)for(let m of d.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:l=l.add(m.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new zs;for(let s of js(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);ir.$s.Ps(i,a)}return n.n_()}x_(e){let t=new zs;return ir.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new zs;return ir.$s.Ps(di(this.databaseId,t),n.i_((function(i){let a=js(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new zs);let i=0;for(let a of js(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&qr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);ir.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new zs;c.seed(o.n_()),ir.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof Ae&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=ou(e),s=ua(e);return(t?n.ni(Lg,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return V.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,d){let m=d?new ka(d.sequenceNumber,new fn(Pi(d.readTime),new se(Un(d.documentKey)),d.largestBatchId)):ka.empty(),I=h.fields.map(([g,N])=>new ni(rt.fromServerFormat(g),N));return new Ei(h.indexId,h.collectionGroup,I,m)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ye(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=ou(e),i=ua(e);return this.B_(e).next(a=>s.ni(Lg,IDBKeyRange.bound(t,t)).next(o=>V.forEach(o,c=>i.put(Rw(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return V.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?V.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),V.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?V.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return oa(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return oa(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=oa(e),i=new Me(xr);return s.oi({index:RI,range:IDBKeyRange.only([n.indexId,this.uid,jl(this.F_(n,t))])},(a,o)=>{i=i.add(new Ws(n.indexId,t,xw(o.arrayValue),xw(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Me(xr),s=this.C_(t,e);if(s==null)return n;let i=Hf(t);if(i!=null){let a=e.data.field(i.fieldPath);if(qr(a))for(let o of a.arrayValue.values||[])n=n.add(new Ws(t.indexId,e.key,this.x_(o),s))}else n=n.add(new Ws(t.indexId,e.key,Ol,s));return n}k_(e,t,n,s,i){W(Fw,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,d,m){let I=c.getIterator(),g=l.getIterator(),N=ra(I),O=ra(g);for(;N||O;){let J=!1,ne=!1;if(N&&O){let Y=h(N,O);Y<0?ne=!0:Y>0&&(J=!0)}else N!=null?ne=!0:J=!0;J?(d(O),O=ra(g)):ne?(m(N),N=ra(I)):(N=ra(I),O=ra(g))}})(s,i,xr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),V.waitFor(a)}B_(e){let t=1;return ua(e).oi({index:SI,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>xr(a,o)).filter((a,o,c)=>!o||xr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=xr(a,e),c=xr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,Ol,se.empty()),c=s[a+1].l_(this.uid,Ol,se.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return xr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Vw)}getMinOffset(e,t){return V.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||ce(44426))).next(Vw)}};function Mw(r){return lt(r,qu)}function oa(r){return lt(r,Cu)}function ou(r){return lt(r,sC)}function ua(r){return lt(r,mu)}function Vw(r){te(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;Gm(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new fn(e.readTime,e.documentKey,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wg=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new rs(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>Ce.fromTimestamp(new je(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>ca(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(te(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return ca(e).oi((a,o)=>{let c=hu(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>V.waitFor(i)).next(()=>s)}forEachTarget(e,t){return ca(e).oi((n,s)=>{let i=hu(this.serializer,s);t(i)})}z_(e){return Gw(e).get(Oh).next(t=>(te(t!==null,2888),t))}H_(e,t){return Gw(e).put(Oh,t)}J_(e,t){return ca(e).put(FI(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=mB(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return ca(e).oi({range:s,index:AI},(a,o,c)=>{let l=hu(this.serializer,o);nC(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=Mr(e);return t.forEach(a=>{let o=Lt(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),V.waitFor(s)}removeMatchingKeys(e,t,n){let s=Mr(e);return V.forEach(t,i=>{let a=Lt(i.path);return V.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=Mr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=Mr(e),i=Ie();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=Un(a[1]),h=new se(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=Lt(t.path),s=IDBKeyRange.bound([n],[nD(n)],!1,!0),i=0;return Mr(e).oi({index:rC,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return ca(e).get(t).next(n=>n?hu(this.serializer,n):null)}};function ca(r){return lt(r,Ja)}function Gw(r){return lt(r,ai)}function Mr(r){return lt(r,za)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qg=class{constructor(e,t){this.db=e,this.garbageCollector=uI(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return xl(e,n)}removeReference(e,t,n){return xl(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return xl(e,t)}eo(e,t){return(function(s,i){let a=!1;return GI(s).ai(o=>VI(s,o,i).next(c=>(c&&(a=!0),V.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,Ce.min()),Mr(e).delete((function(d){return[0,Lt(d.path)]})(a))))});s.push(c)}}).next(()=>V.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return xl(e,t)}X_(e,t){let n=Mr(e),s,i=xt.Lr;return n.oi({index:rC},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==xt.Lr&&t(new se(Un(s)),i),i=l,s=c):i=xt.Lr}).next(()=>{i!==xt.Lr&&t(new se(Un(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function xl(r,e){return Mr(r).put((function(n,s){return{targetId:0,path:Lt(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function jI(r,e){let t=e;for(let n of r.stages)t=PR({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function yB(r,e){return jI(r,[e]).length>0}function qI(r,e){return Qe(r)?yB(r,e):dB(r,e)}function PR(r,e,t){if(e instanceof bi)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof ja)return(function(s,i,a){return a.filter(o=>{let c=gu(_e(i.condition).evaluate(s,o));return c!==void 0&&Bn(c,Jt)})})(r,e,t);if(e instanceof vi)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Ua)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Ha)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Zr)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof qa)return(function(s,i,a){let o=i.orderings.map(c=>({no:_e(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of o){let m=gu(h.evaluate(s,c)),I=gu(h.evaluate(s,l)),g=Ft(m??dr,I??dr);if(g!==0)return d==="ascending"?g:-g}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Yg(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof qa)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=gu(_e(s.expr).evaluate({serializer:r.serializer},t)),a=gu(_e(s.expr).evaluate({serializer:r.serializer},n)),o=Ft(i||dr,a||dr);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function yf(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Zr)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hh=class{constructor(){this.changes=new Tn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,vt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?V.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xg=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Lr(e).put(n)}removeEntry(e,t,n){return Lr(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],Fh(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=vt.newInvalidDocument(t);return Lr(e).oi({index:Hl,range:IDBKeyRange.only(uu(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:vt.newInvalidDocument(t)};return Lr(e).oi({index:Hl,range:IDBKeyRange.only(uu(t))},(s,i)=>{n={document:this.io(t,i),size:xh(i)}}).next(()=>n)}getEntries(e,t){let n=ut();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=ut();return Lr(e).oi((n,s)=>{let i=this.io(se.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=ut(),s=new $e(se.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,xh(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return V.resolve();let s=new Me(jw);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(uu(s.first()),uu(s.last())),a=s.getIterator(),o=a.getNext();return Lr(e).oi({index:Hl,range:i},(c,l,h)=>{let d=se.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&jw(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(uu(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=Qe(t)?Se.fromString(oc(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),Fh(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Lr(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=ut();for(let d of l){let m=this.io(se.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);m.isFoundDocument()&&(qI(t,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=ut(),a=Hw(t,n),o=Hw(t,fn.max());return Lr(e).oi({index:vI,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let d=this.io(se.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new Zg(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Uw(e).get(xg).next(t=>(te(!!t,20021),t))}ro(e,t){return Uw(e).put(xg,t)}io(e,t){if(t){let n=vR(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(Ce.min())))return n}return vt.newInvalidDocument(e)}};function $I(r){return new Xg(r)}var Zg=class extends Hh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new Tn(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Me((i,a)=>ye(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=Aw(this.uo.serializer,a);s=s.add(i.path.popLast());let l=xh(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=Aw(this.uo.serializer,a.convertToNoDocument(Ce.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),V.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function Uw(r){return lt(r,ju)}function Lr(r){return lt(r,kh)}function uu(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Hw(r,e){let t=e.documentKey.path.toArray();return[r,Fh(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function jw(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=ye(t[i],n[i]),s)return s;return s=ye(t.length,n.length),s||(s=ye(t[t.length-2],n[n.length-2]),s||ye(t[t.length-1],n[n.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var em=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jh=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&du(n.mutation,s,Zt.empty(),je.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ie()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ie()){let s=cn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=$s();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=cn();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ie()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=ut(),a=pu(),o=(function(){return pu()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof In)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),du(h.mutation,l,h.mutation.getFieldMask(),je.now())):a.set(l.key,Zt.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new em(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=pu(),s=new $e((a,o)=>a-o),i=Ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||Zt.empty();h=o.applyToLocalView(l,h),n.set(c,h);let d=(s.get(o.batchId)||Ie()).add(c);s=s.insert(o.batchId,d)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,d=jD();h.forEach(m=>{if(!i.has(m)){let I=RD(t.get(m),n.get(m));I!==null&&d.set(m,I),i=i.add(m)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return V.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return Qe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):uS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):jm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):V.resolve(cn()),o=Na,c=i;return a.next(l=>V.forEach(l,(h,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(h)?V.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{c=c.insert(h,m)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,Ie())).next(h=>({batchId:o,changes:HD(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next(n=>{let s=$s();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=$s();return this.indexManager.getCollectionParents(e,i).next(o=>V.forEach(o,c=>{let l=(function(d,m){return new _i(m,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,m)=>{a=a.insert(d,m)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>dB(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(cr(t)==="collection_group"){let i=Zm(t),a=$s();return this.indexManager.getCollectionParents(e,i).next(o=>V.forEach(o,c=>{let l=(function(d,m){let I=d.stages.map(g=>g instanceof vi?new bi(m.canonicalString(),{}):g);return new Tt(d.serializer,I)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,m)=>{a=a.insert(d,m)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,cr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=Ie();for(let c of Ah(t))o=o.add(se.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new X("invalid-argument",`Invalid pipeline source to execute offline: ${lr(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>yB(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,vt.newInvalidDocument(o)))});let s=$s();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&du(o.mutation,a,Zt.empty(),je.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(cr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Se.fromString(oc(t)),n);case"collection_group":throw new X("invalid-argument",`Unexpected collection group pipeline: ${lr(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Ah(t).map(s=>se.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new X("invalid-argument",`Failed to get overlays for pipeline: ${lr(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tm=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return V.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Ut(s.createTime)}})(t)),V.resolve()}getNamedQuery(e,t){return V.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:MI(s.bundledQuery),readTime:Ut(s.readTime)}})(t)),V.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nm=class{constructor(){this.overlays=new $e(se.comparator),this.ho=new Map}getOverlay(e,t){return V.resolve(this.overlays.get(t))}getOverlays(e,t){let n=cn();return V.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=cn();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),V.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),V.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),V.resolve()}getOverlaysForCollection(e,t,n){let s=cn(),i=t.length+1,a=new se(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return V.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new $e((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=cn(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=cn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return V.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Ku(t,n));let i=this.ho.get(t);i===void 0&&(i=Ie(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rm=class{constructor(){this.sessionToken=Ge.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,V.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zu=class{constructor(){this.To=new Me(nt.Po),this.Io=new Me(nt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new nt(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new nt(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new se(new Se([])),n=new nt(t,e),s=new nt(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new se(new Se([])),n=new nt(t,e),s=new nt(t,e+1),i=Ie();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new nt(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},nt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return se.comparator(e.key,t.key)||ye(e.wo,t.wo)}static Ro(e,t){return ye(e.wo,t.wo)||se.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sm=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Me(nt.Po)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Uu(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new nt(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return V.resolve(a)}lookupMutationBatch(e,t){return V.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?ei:this.ss-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new nt(t,0),s=new nt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Me(ye);return t.forEach(s=>{let i=new nt(s,0),a=new nt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),V.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;se.isDocumentKey(i)||(i=i.child(""));let a=new nt(new se(i),0),o=new Me(ye);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),V.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){te(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return V.forEach(t.mutations,s=>{let i=new nt(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new nt(t,0),s=this.bo.firstAfterOrEqual(n);return V.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var im=class{constructor(e){this.Co=e,this.docs=(function(){return new $e(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return V.resolve(n?n.document.mutableCopy():vt.newInvalidDocument(t))}getEntries(e,t){let n=ut();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():vt.newInvalidDocument(s))}),V.resolve(n)}getAllEntries(e){let t=ut();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),V.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;Qe(t)?(i=Se.fromString(oc(t)),a=h=>yB(t,h)):(i=t.path,a=h=>dB(t,h));let o=ut(),c=new se(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||Gm(MD(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return V.resolve(o)}getAllFromCollectionGroup(e,t,n,s){ce(9500)}Fo(e,t){return V.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new am(this)}getSize(e){return V.resolve(this.size)}},am=class extends Hh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),V.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var om=class{constructor(e){this.persistence=e,this.Oo=new Tn(t=>mB(t),nC),this.lastRemoteSnapshotVersion=Ce.min(),this.highestTargetId=0,this.Mo=0,this.No=new zu,this.targetCount=0,this.Bo=rs.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),V.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new rs(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,V.resolve()}updateTargetData(e,t){return this.J_(t),V.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),V.waitFor(i).next(()=>s)}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return V.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),V.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),V.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),V.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return V.resolve(n)}containsKey(e,t){return V.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new xt(0),this.Uo=!1,this.Uo=!0,this.ko=new rm,this.referenceDelegate=e(this),this.Qo=new om(this),this.indexManager=new Jg,this.remoteDocumentCache=(function(s){return new im(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new Lh(t),this.Ko=new tm(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new nm,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new sm(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){W("MemoryPersistence","Starting transaction:",e);let s=new um(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return V.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},um=class extends ph{constructor(e){super(),this.currentSequenceNumber=e}},qh=class r{constructor(e){this.persistence=e,this.zo=new zu,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw ce(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),V.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),V.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),V.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.Yo,n=>{let s=se.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,Ce.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return V.or([()=>V.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},$h=class r{constructor(e,t){this.persistence=e,this.Xo=new Tn(n=>Lt(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=uI(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return V.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return V.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?V.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,Ce.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),V.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),V.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),V.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),V.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Wl(e.data.value)),t}eo(e,t,n){return V.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return V.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cm=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new gh("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(uc)})(e),(function(c){c.createObjectStore(Hu,{keyPath:nR}),c.createObjectStore(wn,{keyPath:bw,autoIncrement:!0}).createIndex(Zs,vw,{unique:!0}),c.createObjectStore(Ka)})(e),qw(e),(function(c){c.createObjectStore(qs)})(e));let a=V.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(za),c.deleteObjectStore(Ja),c.deleteObjectStore(ai)})(e),qw(e)),a=a.next(()=>(function(c){let l=c.store(ai),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:Ce.min().toTimestamp(),targetCount:0};return l.put(Oh,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(wn).ni().next(d=>{c.deleteObjectStore(wn),c.createObjectStore(wn,{keyPath:bw,autoIncrement:!0}).createIndex(Zs,vw,{unique:!0});let m=l.store(wn),I=d.map(g=>m.put(g));return V.waitFor(I)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(Wa,{keyPath:hR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(ju)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(CB,{keyPath:BR})})(e),(function(c){c.createObjectStore(EB,{keyPath:dR})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(_B,{keyPath:_R});l.createIndex(Fg,yR,{unique:!1}),l.createIndex(PI,wR,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(kh,{keyPath:sR});l.createIndex(Hl,iR),l.createIndex(vI,aR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(qs))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(sC,{keyPath:fR,autoIncrement:!0}).createIndex(Lg,pR,{unique:!1}),c.createObjectStore(mu,{keyPath:gR}).createIndex(SI,mR,{unique:!1}),c.createObjectStore(Cu,{keyPath:CR}).createIndex(RI,ER,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(mu).clear()}).next(()=>{t.objectStore(Cu).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(iC,{keyPath:DR})})(e)})),n<18&&s>=18&&ZB()&&(a=a.next(()=>{t.objectStore(mu).clear()}).next(()=>{t.objectStore(Cu).clear()})),a}ta(e){let t=0;return e.store(qs).oi((n,s)=>{t+=xh(s)}).next(()=>{let n={byteSize:t};return e.store(ju).put(xg,n)})}ea(e){let t=e.store(Hu),n=e.store(wn);return t.ni().next(s=>V.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,ei],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(Zs,a).next(o=>V.forEach(o,c=>{te(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=Js(this.serializer,c);return LI(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(za),n=e.store(qs);return e.store(ai).get(Oh).next(s=>{let i=[];return n.oi((a,o)=>{let c=new Se(a),l=(function(d){return[0,Lt(d)]})(c);i.push(t.get(l).next(h=>h?V.resolve():(d=>t.put({targetId:0,path:Lt(d),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>V.waitFor(i))})}ra(e,t){e.createObjectStore(qu,{keyPath:lR});let n=t.store(qu),s=new Ju,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:Lt(c)})}};return t.store(qs).oi({_i:!0},(a,o)=>{let c=new Se(a);return i(c.popLast())}).next(()=>t.store(Ka).oi({_i:!0},([a,o,c],l)=>{let h=Un(o);return i(h.popLast())}))}ia(e){let t=e.store(Ja);return t.oi((n,s)=>{let i=hu(this.serializer,s),a=FI(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(qs),s=[];return n.oi((i,a)=>{let o=t.store(kh),c=(function(d){return d.document?new se(Se.fromString(d.document.name).popFirst(5)):d.noDocument?se.fromSegments(d.noDocument.path):d.unknownDocument?se.fromSegments(d.unknownDocument.path):ce(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>V.waitFor(s))}_a(e,t){let n=t.store(wn),s=$I(this.serializer),i=new Wu(qh.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??Ie();Js(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),V.forEach(o,(c,l)=>{let h=new yt(l),d=Vh.ns(this.serializer,h),m=i.getIndexManager(h),I=Mh.ns(h,this.serializer,m,i.referenceDelegate);return new jh(s,I,d,m).recalculateAndSaveOverlaysForDocumentKeys(new $u(t,xt.Lr),c).next()})})}};function qw(r){r.createObjectStore(za,{keyPath:uR}).createIndex(rC,cR,{unique:!0}),r.createObjectStore(Ja,{keyPath:"targetId"}).createIndex(AI,oR,{unique:!0}),r.createObjectStore(ai)}var Fr="IndexedDbPersistence",wf=18e5,Df=5e3,If="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",KI="main",lm=class r{constructor(e,t,n,s,i,a,o,c,l,h,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=d,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=m=>Promise.resolve(),!r.En())throw new X(j.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Qg(this,s),this.Pa=t+KI,this.serializer=new Lh(c),this.Ia=new Wr(this.Pa,this.ua,new cm(this.serializer)),this.ko=new Gg,this.Qo=new Wg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=$I(this.serializer),this.Ko=new Vg,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Ze(Fr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new X(j.FAILED_PRECONDITION,If);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new xt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ll(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(Bs(e))return W(Fr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return W(Fr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return cu(e).get(sa).next(t=>V.resolve(this.ba(t)))}Sa(e){return Ll(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,wf)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=lt(t,Wa);return n.ni().next(s=>{let i=this.Da(s,wf),a=s.filter(o=>i.indexOf(o)===-1);return V.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?V.resolve(!0):cu(e).get(sa).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,Df)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new X(j.FAILED_PRECONDITION,If);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ll(e).ni().next(n=>this.Da(n,Df).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&W(Fr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[uc,Wa],e=>{let t=new $u(e,xt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>Ll(e).ni().next(t=>this.Da(t,wf).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return Mh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new zg(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Vh.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){W(Fr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?bR:c===17?xI:c===16?TR:c===15?aC:c===14?OI:c===13?kI:c===12?IR:c===11?NI:void ce(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new $u(o,this.$o?this.$o.next():xt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Ze(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new X(j.FAILED_PRECONDITION,iI);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return cu(e).get(sa).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,Df)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new X(j.FAILED_PRECONDITION,If)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return cu(e).put(sa,t)}static En(){return Wr.En()}ya(e){let t=cu(e);return t.get(sa).next(n=>this.ba(n)?(W(Fr,"Releasing primary lease."),t.delete(sa)):V.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Ze(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;XB()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return W(Fr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Ze(Fr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Ze("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function cu(r){return lt(r,uc)}function Ll(r){return lt(r,Wa)}function uC(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hm=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=Ie(),s=Ie();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NR(r,e){return se.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bm=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kh=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return XB()?8:aI(Ye())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new Bm;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return Qe(t)?V.resolve():n.documentReadCount<this.Wa?(la()<=ve.DEBUG&&W("QueryEngine","SDK will not create cache indexes for query:",fu(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),V.resolve()):(la()<=ve.DEBUG&&W("QueryEngine","Query:",fu(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(la()<=ve.DEBUG&&W("QueryEngine","The SDK decides to create cache indexes for query:",fu(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,tn(t))):V.resolve())}za(e,t){if(Qe(t))return V.resolve(null);let n=t;if(hw(n))return V.resolve(null);let s=tn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=th(n,null,"F"),s=tn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=Ie(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,th(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(Qe(t)?(function(a){for(let o of a.stages){if(o instanceof Zr||o instanceof vh)return!1;if(o instanceof ja){if(o.condition instanceof wh&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Yr&&o.condition._expr.params[0].fieldName===wa)continue;return!1}}return!0})(t):hw(t))||s.isEqual(Ce.min())?V.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?V.resolve(null):(la()<=ve.DEBUG&&W("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Iw(t)),this.eu(e,a,t,FD(s,Na)).next(o=>o))})}Za(e,t){let n,s;return Qe(e)?(n=new Me(NR),s=i=>yB(e,i)):(n=new Me(qm(e)),s=i=>dB(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(Qe(e))return(function(o){return o.stages.some(c=>c instanceof Zr||c instanceof vh)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return la()<=ve.DEBUG&&W("QueryEngine","Using full collection scan to execute query:",Iw(t)),this.ja.getDocumentsMatchingQuery(e,t,fn.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cC="LocalStore",kR=3e8,dm=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new $e(ye),this.ru=new Tn(i=>mB(i),nC),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new jh(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function JI(r,e,t,n){return new dm(r,e,t,n)}async function zI(r,e){let t=de(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=Ie();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function OR(r,e){let t=de(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let d=l.batch,m=d.keys(),I=V.resolve();return m.forEach(g=>{I=I.next(()=>h.getEntry(c,g)).next(N=>{let O=l.docVersions.get(g);te(O!==null,48541),N.version.compareTo(O)<0&&(d.applyToRemoteDocument(N,l),N.isValidDocument()&&(N.setReadTime(l.commitVersion),h.addEntry(N)))})}),I.next(()=>o.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=Ie();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function WI(r){let e=de(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function xR(r,e){let t=de(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,d)=>{let m=s.get(d);if(!m)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let I=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?I=I.withResumeToken(Ge.EMPTY_BYTE_STRING,Ce.min()).withLastLimboFreeSnapshotVersion(Ce.min()):h.resumeToken.approximateByteSize()>0&&(I=I.withResumeToken(h.resumeToken,n)),s=s.insert(d,I),(function(N,O,J){return N.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=kR?!0:J.addedDocuments.size+J.modifiedDocuments.size+J.removedDocuments.size>0})(m,I,h)&&o.push(t.Qo.updateTargetData(i,I))});let c=ut(),l=Ie();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(LR(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(Ce.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return V.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function LR(r,e,t){let n=Ie(),s=Ie();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=ut();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(Ce.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):W(cC,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function FR(r,e){let t=de(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=ei),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function Jh(r,e){let t=de(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,V.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new Si(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Qa(r,e,t){let n=de(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!Bs(a))throw a;W(cC,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function fm(r,e,t){let n=de(r),s=Ce.min(),i=Ie();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=de(c),m=d.ru.get(h);return m!==void 0?V.resolve(d.nu.get(m)):d.Qo.getTargetData(l,h)})(n,a,Qe(e)?e:tn(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:Ce.min(),t?i:Ie())).next(o=>(YI(n,o),{documents:o,cu:i})))}function QI(r,e){let t=de(r),n=de(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function pm(r,e){let t=de(r),n=t.iu.get(e)||Ce.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,FD(n,Na),Number.MAX_SAFE_INTEGER)).then(s=>(YI(t,s),s))}function YI(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||Ce.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gm=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Ze(t),this.Au=!1):W("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kn="RemoteStore",mm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new rs(1e3),this.xu=new rs(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{Oi(this)&&(W(Kn,"Restarting streams for network reachability change."),await(async function(c){let l=de(c);l.vu.add(4),await cc(l),l.Fu.set("Unknown"),l.vu.delete(4),await wB(l)})(this))})}),this.Fu=new gm(n,s)}};async function wB(r){if(Oi(r))for(let e of r.Du)await e(!0)}async function cc(r){for(let e of r.Du)await e(!1)}function Cm(r,e){return r.wu.get(e)||void 0}function DB(r,e){let t=de(r),n=Cm(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=Cm(o,c);l!==void 0&&o.bu.delete(l);let h=(function(m,I){return I%2!=0?m.xu.next():m.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);W(Kn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Si(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),BC(t)?hC(t):ro(t).cr()&&lC(t,i)}function Ya(r,e){let t=de(r),n=ro(t),s=Cm(t,e);W(Kn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&XI(t,s),t.yu.size===0&&(n.cr()?n.hr():Oi(t)&&t.Fu.set("Unknown"))}function lC(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Ce.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void W(Kn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}ro(r).wr(e)}function XI(r,e){r.Ou.st(e),ro(r).br(e)}function hC(r){r.Ou=new Jf({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):Ie()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),ro(r).start(),r.Fu.Vu()}function BC(r){return Oi(r)&&!ro(r).ur()&&r.yu.size>0}function Oi(r){return de(r).vu.size===0}function ZI(r){r.Ou=void 0}async function MR(r){r.Fu.set("Online")}async function VR(r){r.yu.forEach((e,t)=>{lC(r,e)})}async function GR(r,e){ZI(r),BC(r)?(r.Fu.mu(e),hC(r)):r.Fu.set("Unknown")}async function UR(r,e,t){if(r.Fu.set("Online"),e instanceof rh&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){W(Kn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await zh(r,n)}else if(e instanceof Ea?r.Ou.It(e):e instanceof nh?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(Ce.min()))try{let n=await WI(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Ge.EMPTY_BYTE_STRING,d.snapshotVersion)),XI(i,l);let m=new Si(d.target,l,h,d.sequenceNumber);lC(i,m)});let c=(function(h,d){let m=new Map;d.targetChanges.forEach((g,N)=>{let O=h.bu.get(N);O!==void 0&&m.set(O,g)});let I=new $e(ye);return d.targetMismatches.forEach((g,N)=>{let O=h.bu.get(g);O!==void 0&&(I=I.insert(O,N))}),new Oa(d.snapshotVersion,m,I,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){W(Kn,"Failed to raise snapshot:",n),await zh(r,n)}}async function zh(r,e,t){if(!Bs(e))throw e;r.vu.add(1),await cc(r),r.Fu.set("Offline"),t||(t=()=>WI(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{W(Kn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await wB(r)})}function eT(r,e){return e().catch(t=>zh(r,t,e))}async function no(r){let e=de(r),t=ss(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:ei;for(;HR(e);)try{let s=await FR(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,jR(e,s)}catch(s){await zh(e,s)}tT(e)&&nT(e)}function HR(r){return Oi(r)&&r.gu.length<10}function jR(r,e){r.gu.push(e);let t=ss(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function tT(r){return Oi(r)&&!ss(r).ur()&&r.gu.length>0}function nT(r){ss(r).start()}async function qR(r){ss(r).Fr()}async function $R(r){let e=ss(r);for(let t of r.gu)e.vr(t.mutations)}async function KR(r,e,t){let n=r.gu.shift(),s=Og.from(n,e,t);await eT(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await no(r)}async function JR(r,e){e&&ss(r).Sr&&await(async function(n,s){if((function(a){return BS(a)&&a!==j.ABORTED})(s.code)){let i=n.gu.shift();ss(n).Er(),await eT(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await no(n)}})(r,e),tT(r)&&nT(r)}async function $w(r,e){let t=de(r);t.asyncQueue.verifyOperationInProgress(),W(Kn,"RemoteStore received new credentials");let n=Oi(t);t.vu.add(3),await cc(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await wB(t)}async function Em(r,e){let t=de(r);e?(t.vu.delete(2),await wB(t)):e||(t.vu.add(2),await cc(t),t.Fu.set("Unknown"))}function ro(r){return r.Mu||(r.Mu=(function(t,n,s){let i=de(t);return i.Mr(),new op(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:MR.bind(null,r),wn:VR.bind(null,r),Sn:GR.bind(null,r),yr:UR.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),BC(r)?hC(r):r.Fu.set("Unknown")):(await r.Mu.stop(),ZI(r))})),r.Mu}function ss(r){return r.Nu||(r.Nu=(function(t,n,s){let i=de(t);return i.Mr(),new up(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:qR.bind(null,r),Sn:JR.bind(null,r),Dr:$R.bind(null,r),Cr:KR.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await no(r)):(await r.Nu.stop(),r.gu.length>0&&(W(Kn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wh=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Ze("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _m=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new ln,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new X(j.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function dC(r,e){if(Ze("AsyncQueue",`${e}: ${r}`),Bs(r))return new X(j.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eu="IndexBackfiller",ym=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){W(Eu,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();W(Eu,`Documents written: ${t}`)}catch(t){Bs(t)?W(Eu,"Ignoring IndexedDB error during index backfill: ",t):await hs(t)}await this.Ju(6e4)})}},wm=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return V.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return W(Eu,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(W(Eu,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=MD(i);Gm(a,n)>0&&(n=a)}),new fn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rT="firestore_clients";function Kw(r,e){return`${rT}_${r}_${e}`}var sT="firestore_mutations";function Jw(r,e,t){let n=`${sT}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var iT="firestore_targets";function Tf(r,e){return`${iT}_${r}_${e}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fn="SharedClientState",Qh=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new X(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Ze(Fn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},_u=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new X(n.error.code,n.error.message))),i?new r(e,n.state,s):(Ze(Fn,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Yh=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=$m();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=BD(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Ze(Fn,`Failed to parse client data for instance '${e}': ${t}`),null)}},Dm=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Ze(Fn,`Failed to parse online state: ${e}`),null)}},Qu=class{constructor(){this.activeTargetIds=$m()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},yu=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new $e(ye),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=Kw(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new Qu),this.hc=new RegExp(`^${rT}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${sT}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${iT}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(Kw(this.persistenceKey,n));if(s){let i=Yh.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(Tf(this.persistenceKey,e));if(s){let i=_u.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Tf(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return W(Fn,"READ",e,t),t}setItem(e,t){W(Fn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){W(Fn,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(W(Fn,"EVENT",t.key,t.newValue),t.key===this.lc)return void Ze("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=xt.Lr;if(i!=null)try{let o=JSON.parse(i);te(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Ze(Fn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==xt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new Qh(this.currentUser,e,t,n),i=Jw(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=Jw(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=Tf(this.persistenceKey,e),i=new _u(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return Yh.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return Qh.tc(new yt(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return _u.tc(s,t)}Vc(e){return Dm.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);W(Fn,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=$m();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Xh=class{constructor(){this.Qc=new Qu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Qu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aT(){return typeof window<"u"?window:null}function ql(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yu=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||se.comparator(t.key,n.key):(t,n)=>se.comparator(t.key,n.key),this.keyedMap=$s(),this.sortedSet=new $e(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zh=class{constructor(){this.Kc=new $e(se.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ce(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Xa=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,Yu.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&gB(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Im=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Tm=class{constructor(){this.queries=zw(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=de(t),i=s.queries;s.queries=zw(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new X(j.ABORTED,"Firestore shutting down"))}};function zw(){return new Tn(r=>TI(r),gB)}async function oT(r,e){let t=de(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Im,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=dC(a,`Initialization of query '${Qe(e.query)?lr(e.query):fu(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&fC(t)}async function uT(r,e){let t=de(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function zR(r,e){let t=de(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&fC(t)}function WR(r,e,t){let n=de(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function fC(r){r.Yc.forEach(e=>{e.next()})}var bm;(function(r){r.Default="default",r.Cache="cache"})(bm||(bm={}));var eB=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Xa(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Xa.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==bm.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tB=class{constructor(e){this.key=e}},nB=class{constructor(e){this.key=e}},vm=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=Ie(),this.mutatedKeys=Ie(),this.Rl=Qe(e)?Yg(e):qm(e),this.Al=new Yu(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new Zh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,m)=>{let I=s.get(d),g=qI(this.query,m)?m:null,N=!!I&&this.mutatedKeys.has(I.key),O=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),J=!1;I&&g?I.data.isEqual(g.data)?N!==O&&(n.track({type:3,doc:g}),J=!0):this.pl(I,g)||(n.track({type:2,doc:g}),J=!0,(c&&this.Rl(g,c)>0||l&&this.Rl(g,l)<0)&&(o=!0)):!I&&g?(n.track({type:0,doc:g}),J=!0):I&&!g&&(n.track({type:1,doc:I}),J=!0,(c||l)&&(o=!0)),J&&(g?(a=a.add(g),i=O?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(Qe(this.query)){let d=[];a.forEach(g=>d.push(g));let m=jI(this.query,d),I=new Yu(Yg(this.query));for(let g of m)I=I.add(g);a.forEach(g=>{I.has(g.key)||(i=i.delete(g.key),n.track({type:1,doc:g}))}),a=I}else{let d=this.yl(this.query);for(;a.size>h;){let m=d==="F"?a.last():a.first();a=a.delete(m.key),i=i.delete(m.key),n.track({type:1,doc:m})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return Qe(e)?yf(e)?.limit:e.limit||void 0}yl(e){if(Qe(e)){let t=yf(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Qe(e)){let n=yf(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(I,g){let N=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ce(20277,{Bt:O})}};return N(I)-N(g)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new Xa(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Zh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=Ie(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new nB(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new tB(n))}),t}vl(e){this.Tl=e.cu,this.Il=Ie();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Xa.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},so="SyncEngine",Am=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Sm=class{constructor(e){this.key=e,this.Cl=!1}},Rm=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new Tn(o=>TI(o),gB),this.Ml=new Map,this.Nl=new Set,this.Bl=new $e(se.comparator),this.Ll=new Map,this.$l=new zu,this.Ul={},this.kl=new Map,this.Ql=rs.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function QR(r,e,t=!0){let n=IB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await cT(n,e,t,!0),s}async function YR(r,e){let t=IB(r);await cT(t,e,!0,!1)}async function cT(r,e,t,n){let s=await Jh(r.localStore,Qe(e)?e:tn(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await pC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&DB(r.remoteStore,s),o}async function pC(r,e,t,n,s){r.Kl=(d,m,I)=>(async function(N,O,J,ne){let Y=O.view.dl(J);Y.Xa&&(Y=await fm(N.localStore,O.query,!1).then(({documents:R})=>O.view.dl(R,Y)));let oe=ne&&ne.targetChanges.get(O.targetId),De=ne&&ne.targetMismatches.get(O.targetId)!=null,ge=O.view.applyChanges(Y,N.isPrimaryClient,oe,De);return Pm(N,O.targetId,ge.Sl),ge.snapshot})(r,d,m,I);let i=await fm(r.localStore,e,!0),a=new vm(e,i.cu),o=a.dl(i.documents),c=Su.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);Pm(r,t,l.Sl);let h=new Am(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function XR(r,e,t){let n=de(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!gB(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Qa(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Ya(n.remoteStore,s.targetId),Za(n,s.targetId)}).catch(hs)):(Za(n,s.targetId),await Qa(n.localStore,s.targetId,!0))}async function ZR(r,e){let t=de(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Ya(t.remoteStore,n.targetId))}async function eP(r,e,t){let n=EC(r);try{let s=await(function(a,o){let c=de(a),l=je.now(),h=o.reduce((I,g)=>I.add(g.key),Ie()),d,m;return c.persistence.runTransaction("Locally write mutations","readwrite",I=>{let g=ut(),N=Ie();return c.su.getEntries(I,h).next(O=>{g=O,g.forEach((J,ne)=>{ne.isValidDocument()||(N=N.add(J))})}).next(()=>c.localDocuments.getOverlayedDocuments(I,g)).next(O=>{d=O;let J=[];for(let ne of o){let Y=aS(ne,d.get(ne.key).overlayedDocument);Y!=null&&J.push(new In(ne.key,Y,TD(Y.value.mapValue),Kt.exists(!0)))}return c.mutationQueue.addMutationBatch(I,l,J,o)}).next(O=>{m=O;let J=O.applyToLocalDocumentSet(d,N);return c.documentOverlayCache.saveOverlays(I,O.batchId,J)})}).then(()=>({batchId:m.batchId,changes:HD(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new $e(ye)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await ds(n,s.changes),await no(n.remoteStore)}catch(s){let i=dC(s,"Failed to persist write");t.reject(i)}}async function lT(r,e){let t=de(r);try{let n=await xR(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(te(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?te(a.Cl,14607):s.removedDocuments.size>0&&(te(a.Cl,42227),a.Cl=!1))}),await ds(t,n,e)}catch(n){await hs(n)}}function Ww(r,e,t){let n=de(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=de(a);c.onlineState=o;let l=!1;c.queries.forEach((h,d)=>{for(let m of d.zc)m.Zc(o)&&(l=!0)}),l&&fC(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function tP(r,e,t){let n=de(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new $e(se.comparator);a=a.insert(i,vt.newNoDocument(i,Ce.min()));let o=Ie().add(i),c=new Oa(Ce.min(),new Map,new $e(ye),a,ut(),o);await lT(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),CC(n)}else await Qa(n.localStore,e,!1).then(()=>Za(n,e,t)).catch(hs)}async function nP(r,e){let t=de(r),n=e.batch.batchId;try{let s=await OR(t.localStore,e);mC(t,n,null),gC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await ds(t,s)}catch(s){await hs(s)}}async function rP(r,e,t){let n=de(r);try{let s=await(function(a,o){let c=de(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(d=>(te(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(l,d))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);mC(n,e,t),gC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await ds(n,s)}catch(s){await hs(s)}}function gC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function mC(r,e,t){let n=de(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function Za(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||hT(r,n)})}function hT(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Ya(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),CC(r))}function Pm(r,e,t){for(let n of t)n instanceof tB?(r.$l.addReference(n.key,e),sP(r,n)):n instanceof nB?(W(so,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||hT(r,n.key)):ce(19791,{Gl:n})}function sP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(W(so,"New document in limbo: "+t),r.Nl.add(n),CC(r))}function CC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new se(Se.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Sm(t)),r.Bl=r.Bl.insert(t,n),DB(r.remoteStore,new Si(tn(to(t.path)),n,"TargetPurposeLimboResolution",xt.Lr))}}async function ds(r,e,t){let n=de(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=hm.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=de(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>V.forEach(l,m=>V.forEach(m.Ua,I=>h.persistence.referenceDelegate.addReference(d,m.targetId,I)).next(()=>V.forEach(m.ka,I=>h.persistence.referenceDelegate.removeReference(d,m.targetId,I)))))}catch(d){if(!Bs(d))throw d;W(cC,"Failed to update sequence numbers: "+d)}for(let d of l){let m=d.targetId;if(!d.fromCache){let I=h.nu.get(m),g=I.snapshotVersion,N=I.withLastLimboFreeSnapshotVersion(g);h.nu=h.nu.insert(m,N)}}})(n.localStore,i))}async function iP(r,e){let t=de(r);if(!t.currentUser.isEqual(e)){W(so,"User change. New user:",e.toKey());let n=await zI(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new X(j.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await ds(t,n.ou)}}function aP(r,e){let t=de(r),n=t.Ll.get(e);if(n&&n.Cl)return Ie().add(n.key);{let s=Ie(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function oP(r,e){let t=de(r),n=await fm(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&Pm(t,e.targetId,s.Sl),s}async function uP(r,e){let t=de(r);return pm(t.localStore,e).then(n=>ds(t,n))}async function cP(r,e,t,n){let s=de(r),i=await(function(o,c){let l=de(o),h=de(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",d=>h.rs(d,c).next(m=>m?l.localDocuments.getDocuments(d,m):V.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await no(s.remoteStore):t==="acknowledged"||t==="rejected"?(mC(s,e,n||null),gC(s,e),(function(o,c){de(de(o).mutationQueue).cs(c)})(s.localStore,e)):ce(6720,"Unknown batchState",{jl:t}),await ds(s,i)):W(so,"Cannot apply mutation batch with id: "+e)}async function lP(r,e){let t=de(r);if(IB(t),EC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await Qw(t,n.toArray());t.ql=!0,await Em(t.remoteStore,!0);for(let i of s)DB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(Za(t,a),Qa(t.localStore,a,!0))),Ya(t.remoteStore,a)}),await s,await Qw(t,n),(function(a){let o=de(a);o.Ll.forEach((c,l)=>{Ya(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new $e(se.comparator)})(t),t.ql=!1,await Em(t.remoteStore,!1)}}async function Qw(r,e,t){let n=de(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await Jh(n.localStore,Qe(c[0])?c[0]:tn(c[0]));for(let l of c){let h=n.Ol.get(l),d=await oP(n,h);d.snapshot&&i.push(d.snapshot)}}else{let l=await QI(n.localStore,a);o=await Jh(n.localStore,l),await pC(n,BT(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function BT(r){return sr(r)?r:VD(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function hP(r){return(function(t){return de(de(t).persistence).La()})(de(r).localStore)}async function BP(r,e,t,n){let s=de(r);if(s.ql)return void W(so,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(Qe(i[0]))switch(cr(i[0])){case"collection_group":case"collection":a=await pm(s.localStore,_I(i[0]));break;case"documents":a=await(function(l,h){let d=de(l),m=Ie(...Ah(h).map(I=>se.fromPath(I)));return d.persistence.runTransaction("Get documents for pipeline","readonly",I=>d.su.getEntries(I,m)).then(I=>I)})(s.localStore,i[0]);break;default:hn(""),a=$s()}else a=await pm(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Oa.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ge.EMPTY_BYTE_STRING);await ds(s,a,o);break}case"rejected":await Qa(s.localStore,e,!0),Za(s,e,n);break;default:ce(64155,t)}}async function dP(r,e,t){let n=IB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){W(so,"Adding an already active target "+s);continue}let i=await QI(n.localStore,s),a=await Jh(n.localStore,i);await pC(n,BT(i),a.targetId,!1,a.resumeToken),DB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await Qa(n.localStore,s,!1).then(()=>{Ya(n.remoteStore,s),Za(n,s)}).catch(hs)}}function IB(r){let e=de(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=lT.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=aP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=tP.bind(null,e),e.Fl.yr=zR.bind(null,e.eventManager),e.Fl.Wl=WR.bind(null,e.eventManager),e}function EC(r){let e=de(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=nP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=rP.bind(null,e),e}var is=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=fB(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return JI(this.persistence,new Kh,e.initialUser,this.serializer)}Hl(e){return new Wu(qh.Jo,this.serializer)}zl(e){return new Xh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};is.provider={build:()=>new is};var rB=class extends is{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){te(this.persistence.referenceDelegate instanceof $h,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new mh(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new Wu(n=>$h.Jo(n,t),this.serializer)}},Xu=class extends is{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await EC(this.Xl.syncEngine),await no(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return JI(this.persistence,new Kh,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new mh(n,e.asyncQueue,t)}Zl(e,t){let n=new wm(t,this.persistence);return new ym(e.asyncQueue,n)}Hl(e){let t=uC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new lm(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,aT(),ql(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Xh}},sB=class extends Xu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof yu&&(this.sharedClientState.syncEngine={$c:cP.bind(null,t),Uc:BP.bind(null,t),kc:dP.bind(null,t),La:hP.bind(null,t),Lc:uP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await lP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=aT();if(!yu.En(t))throw new X(j.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=uC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new yu(t,e.asyncQueue,n,e.clientId,e.initialUser)}},as=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Ww(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=iP.bind(null,this.syncEngine),await Em(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Tm})()}createDatastore(e){let t=fB(e.databaseInfo.databaseId),n=NS(e.databaseInfo);return kS(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new mm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>Ww(this.syncEngine,t,0),(function(){return hh.En()?new hh:new rp})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let d=new Rm(s,i,a,o,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=de(t);W(Kn,"RemoteStore shutting down."),n.vu.add(5),await cc(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};as.provider={build:()=>new as};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var os="FirestoreClient",Nm=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=yt.UNAUTHENTICATED,this.clientId=_a.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{W(os,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(W(os,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new ln;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=dC(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function bf(r,e){r.asyncQueue.verifyOperationInProgress(),W(os,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await zI(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function Yw(r,e){r.asyncQueue.verifyOperationInProgress();let t=await fP(r);W(os,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>$w(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>$w(e.remoteStore,s)),r._onlineComponents=e}async function fP(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){W(os,"Using user provided OfflineComponentProvider");try{await bf(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===j.FAILED_PRECONDITION||s.code===j.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;hn("Error using user provided cache. Falling back to memory cache: "+t),await bf(r,new is)}}else W(os,"Using default OfflineComponentProvider"),await bf(r,new rB(void 0));return r._offlineComponents}async function dT(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(W(os,"Using user provided OnlineComponentProvider"),await Yw(r,r._uninitializedComponentsProvider._online)):(W(os,"Using default OnlineComponentProvider"),await Yw(r,new as))),r._onlineComponents}function pP(r){return dT(r).then(e=>e.syncEngine)}async function km(r){let e=await dT(r),t=e.eventManager;return t.onListen=QR.bind(null,e.syncEngine),t.onUnlisten=XR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=YR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=ZR.bind(null,e.syncEngine),t}function fT(r,e,t,n){let s=new Wh(n),i=new eB(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>oT(await km(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>uT(await km(r),i))}}function pT(r,e,t={}){let n=new ln;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Wh({next:m=>{h.Lu(),a.enqueueAndForget(()=>uT(i,d));let I=m.docs.has(o);!I&&m.fromCache?l.reject(new X(j.UNAVAILABLE,"Failed to get document because the client is offline.")):I&&m.fromCache&&c&&c.source==="server"?l.reject(new X(j.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(m)},error:m=>l.reject(m)}),d=new eB(to(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return oT(i,d)})(await km(r),r.asyncQueue,e,t,n)),n.promise}function gT(r,e){let t=new ln;return r.asyncQueue.enqueueAndForget(async()=>eP(await pP(r),e,t)),t.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _C=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ct(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new gP(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(gr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},gP=class extends _C{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iB=class{convertValue(e,t="none"){switch(st(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(jr(e))return this.convertToInt32Value(e.mapValue);if(dn(e))return this.convertToDecimal128Value(e.mapValue)}return qe(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Dn(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return wi.instance();case 1:return Di.instance();default:throw ce(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return cs(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[hi].arrayValue?.values?.map(n=>qe(n.doubleValue));return new nn(t)}convertToBsonObjectId(e){let t=e.fields?.[Bi]?.stringValue??"";return new xa(t)}convertToBytesWithSubtype(e){let t=e.fields?.[va],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=Dn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new jn(Ge.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[ar],n=Number(t?.mapValue?.fields?.[Du]?.integerValue),s=Number(t?.mapValue?.fields?.[Iu]?.integerValue);return new La(n,s)}convertToRegexValue(e){let t=e.fields?.[Mn]?.mapValue?.fields?.[Ta]?.stringValue??"",n=e.fields?.[Mn]?.mapValue?.fields?.[ba]?.stringValue??"";return new Ga(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[ls]?.integerValue);return new Va(t)}convertToDecimal128Value(e){let t=e.fields?.[Br]?.stringValue??"";return new Fa(t)}convertGeoPoint(e){return new or(qe(e.latitude),qe(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=rc(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Da(e));default:return null}}convertTimestamp(e){let t=hr(e);return new je(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=Se.fromString(e);te(eI(n),9688,{name:e});let s=new Hr(n.get(1),n.get(3)),i=new se(n.popFirst(5));return s.isEqual(t)||Ze(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mT(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xw="AsyncQueue",aB=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new dh(this,"async_queue_retry"),this.TE=()=>{let n=ql();n&&W(Xw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=ql();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=ql();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new ln;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Bs(e))throw e;W(Xw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Ze("INTERNAL UNHANDLED ERROR: ",Zw(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=_m.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&ce(47125,{dE:Zw(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function Zw(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var us=class extends Wm{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new aB,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new aB(e),this._firestoreClient=void 0,await e}}};function yC(r,e,t){t||(t=zl);let n=zi(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(En(i,e))return s;throw new X(j.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new X(j.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<oI)throw new X(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Ts(e.host)&&xc(e.host),n.initialize({options:e,instanceIdentifier:t})}function lc(r){if(r._terminated)throw new X(j.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||mP(r),r._firestoreClient}function mP(r){let e=r._freezeSettings(),t=xS(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Nm(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function wC(r){if(r._initialized&&!r._terminated)throw new X(j.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new ln;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!Wr.En())return Promise.resolve();let s=n+KI;await Wr.delete(s)})(uC(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function DC(r){return KE(r.app,"firestore",r._databaseId.database),r._delete()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zu=class extends iB{constructor(e){super(),this.firestore=e}convertBytes(e){return new jn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ct(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vr=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Ur=class r extends _C{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new oi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(gr("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new X(j.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Ur._jsonSchemaVersion="firestore/documentSnapshot/1.0",Ur._jsonSchema={type:et("string",Ur._jsonSchemaVersion),bundleSource:et("string","DocumentSnapshot"),bundleName:et("string"),bundle:et("string")};var oi=class extends Ur{data(e={}){return super.data(e)}},ui=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Vr(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new oi(this._firestore,this._userDataWriter,n.key,n,new Vr(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new X(j.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{Qe(s._snapshot.query)?Yg(s._snapshot.query):qm(s.query._query);let c=new oi(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Vr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new oi(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Vr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:CP(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new X(j.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=_a.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function CP(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ce(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ui._jsonSchemaVersion="firestore/querySnapshot/1.0",ui._jsonSchema={type:et("string",ui._jsonSchemaVersion),bundleSource:et("string","QuerySnapshot"),bundleName:et("string"),bundle:et("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EP(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new X(j.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var hc=class{},TC=class extends hc{};function DT(r,e,...t){let n=[];e instanceof hc&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(c=>c instanceof bC).length,o=i.filter(c=>c instanceof TB).length;if(a>1||a>0&&o>0)throw new X(j.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var TB=class r extends TC{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return TT(e._query,t),new Ii(e.firestore,e.converter,BB(e._query,t))}_parse(e){let t=Qm(e.firestore);return(function(i,a,o,c,l,h,d){let m;if((function(N,O){if(typeof N=="number"&&isNaN(N)&&O!=="=="&&O!=="!="&&O!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(N===null&&O!=="=="&&O!=="!="&&O!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new X(j.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){ET(d,h);let g=[];for(let N of d)g.push(CT(c,i,N));m={arrayValue:{values:g}}}else m=CT(c,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||ET(d,h),m=dI(o,a,d,h==="in"||h==="not-in");return Ae.create(l,h,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function IT(r,e,t){let n=e,s=gr("where",r);return TB._create(s,n,t)}var bC=class r extends hc{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Le.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)TT(a,c),a=BB(a,c)})(e._query,t),new Ii(e.firestore,e.converter,BB(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function CT(r,e,t){if(typeof(t=ze(t))=="string"){if(t==="")throw new X(j.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!jm(e)&&t.indexOf("/")!==-1)throw new X(j.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(Se.fromString(t));if(!se.isDocumentKey(n))throw new X(j.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return di(r,new se(n))}if(t instanceof ct)return di(r,t._key);throw new X(j.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${tc(t)}.`)}function ET(r,e){if(!Array.isArray(r)||r.length===0)throw new X(j.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function TT(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new X(j.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new X(j.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _T(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var vC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=_P(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function bT(r){return new vC(r)}var AC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=as.provider,this._offlineComponentProvider={build:t=>new Xu(t,e?.cacheSizeBytes,this.forceOwnership)}}},SC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=as.provider,this._offlineComponentProvider={build:t=>new sB(t,e?.cacheSizeBytes)}}};function _P(r){return new AC(r?.forceOwnership)}function vT(){return new SC}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var RC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Qm(e)}set(e,t,n){this._verifyNotCommitted();let s=IC(e,this._firestore),i=mT(s.converter,t,n),a=lI(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Kt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=IC(e,this._firestore),a;return a=typeof(t=ze(t))=="string"||t instanceof yi?BI(this._dataReader,"WriteBatch.update",i._key,t,n,s):hI(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Kt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=IC(e,this._firestore);return this._mutations=this._mutations.concat(new mi(t._key,Kt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new X(j.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function IC(r,e){if((r=ze(r)).firestore!==e)throw new X(j.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AT(r){r=Ni(r,ct);let e=Ni(r.firestore,us),t=lc(e);return pT(t,r._key).then(n=>ST(e,r,n))}function bB(r,...e){r=ze(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||_T(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(_T(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof ct)a=Ni(r.firestore,us),o=to(r._key.path),i={next:l=>{e[n]&&e[n](ST(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Ni(r,Ii);a=Ni(l.firestore,us),o=l._query;let h=new Zu(a);i={next:d=>{e[n]&&e[n](new ui(a,h,l,d))},error:e[n+1],complete:e[n+2]},EP(r._query)}let c=lc(a);return fT(c,o,s,i)}function yP(r,e){let t=lc(r);return gT(t,e)}function ST(r,e,t){let n=t.docs.get(e._key),s=new Zu(r);return new Ur(r,s,e._key,n,new Vr(t.hasPendingWrites,t.fromCache),e.converter)}function RT(r){return r=Ni(r,us),lc(r),new RC(r,e=>yP(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yT="@firebase/firestore",wT="4.21.0";(function(e,t=!0){eD(Pr),Rr(new sn("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new us(new uh(n.getProvider("auth-internal")),new lh(a,n.getProvider("app-check-internal")),hD(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),_n(yT,wT,e),_n(yT,wT,"esm2020")})();var ke=r=>document.getElementById(r),ee=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Bc=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),oo=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),Er=r=>{let[e,t,n]=r.split("-").map(Number);return new Date(e,t-1,n)},Je=()=>oo(new Date),xi=(r,e)=>{let t=Er(r);return t.setDate(t.getDate()+e),oo(t)},Jn=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],io=[1,2,3,4,5,6,0],kC=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],fc=r=>{let e=Er(r);return e.getDate()+" "+kC[e.getMonth()].slice(0,3)+" "+e.getFullYear()},ao=r=>Jn[Er(r).getDay()]+", "+fc(r),zn=r=>{let[e,t]=(r||"0:0").split(":").map(Number);return e*60+t},PC=r=>{let[e,t]=r.split(":").map(Number);return(e%12||12)+"."+String(t).padStart(2,"0")+(e<12?" pagi":e<14?" tengah hari":e<19?" petang":" malam")},NC=(r,e)=>Math.round((zn(e)-zn(r))/60*100)/100,bn=r=>String(Math.round(r*100)/100),pn=r=>"RM "+(r/100).toLocaleString("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}),Cr=(r,e)=>(r||"").localeCompare(e||""),vB={hadir:"Hadir",lewat:"Lewat",tidak:"Tidak hadir",batal:"Kelas batal"},PT=["Tidak suka","Kurang suka","Biasa","Suka","Suka sangat"],wP="Pusat Tuisyen Sinergi Gemilang",NT=[["utama","Ringkasan"],["guru","Guru"],["jadual","Kelas & jadual"],["hadir","Kehadiran"],["bayar","Bayaran"],["prestasi","Prestasi"],["tetapan","Tetapan"]],DP=["Bayaran dikira mengikut jam mengajar yang dihadiri, berdasarkan kadar sejam yang dinyatakan di atas.","Sesi yang tidak dihadiri tidak dibayar. Jika kelas diambil oleh guru ganti, bayaran sesi itu diberikan kepada guru ganti.","Kelas gabungan, iaitu beberapa tahap yang diajar serentak, dikira sebagai satu sesi.","Tutor hendaklah memaklumkan pihak pusat seawal mungkin jika tidak dapat hadir, supaya guru ganti dapat diatur.","Tutor hendaklah hadir tepat pada masanya dan membuat persediaan mengajar yang mencukupi.","Maklumat pelajar dan ibu bapa adalah sulit dan tidak boleh didedahkan kepada pihak lain.","Jadual kelas boleh dipinda mengikut keperluan pusat dengan makluman awal kepada tutor.","Pelantikan ini boleh ditamatkan oleh mana-mana pihak dengan notis bertulis 14 hari."],dc=r=>{let e=Er(r);return e.getDate()+" "+kC[e.getMonth()]+" "+e.getFullYear()},kT=null,OT=()=>kT??=new Promise((r,e)=>{let t=document.createElement("script");t.src="surat.js",t.onload=()=>r(self.jspdf.jsPDF),t.onerror=()=>{kT=null,t.remove(),e(Error())},document.head.append(t)});function IP(r,e){let t=new r({unit:"mm",format:"a4"}),n=22,s=166,i=297,a=0,o=(g,N=11,O="#1b1a38")=>{t.setFont("helvetica",g?"bold":"normal"),t.setFontSize(N),t.setTextColor(O)},c=g=>{a+g>i-22&&(t.addPage(),a=24)},l=(g,{b:N=0,z:O=11,x:J=n,w:ne=s,jarak:Y=3,c:oe}={})=>{o(N,O,oe);let De=O*.48;for(let ge of t.splitTextToSize(String(g),ne))c(De),t.text(ge,J,a),a+=De;a+=Y};t.addImage(self.LOGO_SURAT,"JPEG",n,12,30,25.9),o(1,17,"#14573a");let h=t.splitTextToSize(e.pusat,s-36);t.text(h,n+36,20),o(0,9.5,"#45445e");{let g=26+(h.length-1)*7;for(let N of[...t.splitTextToSize(e.alamatP||"",s-36),[e.telP&&"Tel: "+e.telP,e.emelP].filter(Boolean).join("   "),[e.webP,e.daftar&&"No. pendaftaran: "+e.daftar].filter(Boolean).join("   ")].flatMap(O=>O?t.splitTextToSize(O,s-36):[]))t.text(N,n+36,g),g+=4.4;a=Math.max(42,g)}if(t.setFillColor("#14573a"),t.rect(n,a,s,1.1,"F"),t.setFillColor("#f9ed12"),t.rect(n,a+1.1,s,.7,"F"),a+=11,o(0),t.text("Rujukan: "+e.ruj,n,a),t.text("Tarikh: "+dc(e.tarikh),n+s,a,{align:"right"}),a+=11,l(e.nama,{b:1,jarak:.4}),e.ic&&l("No. KP: "+e.ic,{jarak:.4}),e.alamat)for(let g of e.alamat.split(`
`))l(g,{jarak:.4});a+=6,l("Tuan/Puan,",{jarak:4}),l("SURAT PELANTIKAN SEBAGAI "+e.jawatan.toUpperCase(),{b:1,z:12.5,jarak:4}),l("Dengan hormatnya perkara di atas dirujuk.",{jarak:3.5}),l(`2.  Sukacita dimaklumkan bahawa ${e.pusat} melantik tuan/puan sebagai ${e.jawatan} mulai ${dc(e.mula)}${e.tamat?" hingga "+dc(e.tamat):""}. Butiran pelantikan adalah seperti berikut:`,{jarak:4});let d=(g,N)=>{o(0,10.5);let O=t.splitTextToSize(N,s-58),J=Math.max(1,O.length)*5+3.4;c(J),t.setDrawColor("#cde3d7"),t.setLineWidth(.25),t.line(n,a+J-4.6,n+s,a+J-4.6),o(1,10.5),t.text(g,n+1,a),o(0,10.5),t.text(O,n+56,a),a+=J+.8};d("Jawatan",e.jawatan),e.subjek&&d("Subjek",e.subjek),d("Tarikh mula",dc(e.mula)),e.tamat&&d("Tarikh tamat",dc(e.tamat));for(let[g,N]of e.kadar)d(g,N);a+=4;let m=3;if(e.kelas.length){c(24),l(`${m++}.  Kelas yang ditugaskan setakat tarikh surat ini:`,{jarak:2.5});let g=()=>{t.setFillColor("#14573a"),t.rect(n,a-4.6,s,6.8,"F"),o(1,10,"#ffffff"),t.text("Hari",n+2,a),t.text("Masa",n+28,a),t.text("Kelas",n+86,a),a+=7.4};g();for(let[N,O,J]of e.kelas){o(0,10);let ne=t.splitTextToSize(J,s-88),Y=ne.length*4.8+2.4;a+Y>i-22&&(t.addPage(),a=24,g(),o(0,10)),t.text(N,n+2,a),t.text(O,n+28,a),t.text(ne,n+86,a),t.setDrawColor("#cde3d7"),t.line(n,a+Y-4.7,n+s,a+Y-4.7),a+=Y+.4}a+=5}c(20),l(`${m++}.  Pelantikan ini tertakluk kepada terma berikut:`,{jarak:2}),e.terma.forEach((g,N)=>{o(0,10.5);let O=t.splitTextToSize(g,s-14);c(O.length*5),t.text(`(${String.fromCharCode(97+N%26)})`,n+4,a),t.text(O,n+13,a),a+=O.length*5+1.4}),a+=3,l(`${m}.  Sila tandatangan ruangan penerimaan di bawah dan kembalikan satu salinan kepada pihak pusat. Kerjasama tuan/puan didahului dengan ucapan terima kasih.`,{jarak:5}),c(48),l("Yang benar,",{jarak:18}),t.setDrawColor("#1b1a38"),t.setLineWidth(.3),t.line(n,a,n+70,a),a+=5,l(e.tt||"Nama:",{b:!!e.tt,jarak:.3}),l(e.ttJ||"Jawatan:",{jarak:.3}),l(e.pusat,{jarak:9}),c(62),t.setDrawColor("#14573a"),t.setLineWidth(.4),t.rect(n,a-2,s,56),a+=5,l("PENERIMAAN PELANTIKAN",{b:1,x:n+5,w:s-10,jarak:2}),l(`Saya, ${e.nama}${e.ic?" (No. KP: "+e.ic+")":""}, menerima pelantikan ini dan bersetuju dengan terma yang dinyatakan di atas.`,{x:n+5,w:s-10,z:10.5,jarak:17}),t.setDrawColor("#1b1a38"),t.setLineWidth(.3),t.line(n+5,a,n+75,a),t.line(n+100,a,n+s-5,a),a+=5,o(0,10),t.text("Tandatangan",n+5,a),t.text("Tarikh",n+100,a);let I=t.getNumberOfPages();for(let g=1;g<=I;g++)t.setPage(g),o(0,8.5,"#6b6a80"),t.text(e.ruj,n,i-10),t.text(`Muka surat ${g} daripada ${I}`,n+s,i-10,{align:"right"});return t.output("blob")}function xT({db:r,me:e,akses:t}){let n={hrGuru:new Map,hrKelas:new Map,hrSesi:new Map,hrPrestasi:new Map,hrTetapan:new Map,hrCuti:new Map},s={},i={},a=()=>NT.some(([p])=>p===location.hash.slice(1))?location.hash.slice(1):"utama",o=p=>{c=p,a()!==p&&(location.hash=p),Rt(),scrollTo(0,0)},c=a(),l="aktif",h="",d=Je(),m=Je().slice(0,7),I=null,g=0,N="bulan",O=Je().slice(0,7),J=Je(),ne=xi(Je(),-100).slice(0,8)+"01",Y=()=>{let p=n.hrTetapan.get("pusat")||{},y=n.hrTetapan.get("surat")||{};return{P:{...p,nama:p.nama||wP,alamat:p.alamat??y.alamat??"",tel:p.tel??y.tel??"",daftar:p.daftar??y.daftar??""},T:{...y,jawatan:y.jawatan||"Pengurus",jawatanT:y.jawatanT||"Tutor Sambilan",awalan:y.awalan||"PTSG/TUTOR",terma:y.terma?.length?y.terma:DP}}},oe=(p,y)=>ki(r,"data",e,p,y);function De(p){i[p]?.(),s[p]={ok:!1,pend:!1};let y=ac(r,"data",e,p);i[p]=bB(p==="hrSesi"?DT(y,IT("tarikh",">=",ne)):y,{includeMetadataChanges:!0},w=>{n[p]=new Map(w.docs.map(_=>[_.id,_.data()])),s[p]={ok:!w.metadata.fromCache,pend:w.metadata.hasPendingWrites},mn()},w=>{s[p]={ok:!1,pend:!1,ralat:w.code},mn()})}let ge=p=>{p<ne&&(ne=p.slice(0,8)+"01",i.hrSesi&&De("hrSesi"))};function R(){i.hrGuru||Object.keys(n).forEach(De)}let v=p=>{ke("hrMsg").textContent=p};function A(p,y){let w=RT(r);p.forEach(_=>_(w)),y&&v(y),w.commit().catch(_=>v(_.code==="permission-denied"?"Ditolak: akaun ini tiada akses untuk mengubah data guru.":"Tidak dapat menyimpan ("+_.code+"). Cuba lagi."))}function x(){let p=new Map(t().map(w=>[w.emel,w])),y=[];for(let[w,_]of n.hrGuru){let C=_.emel&&p.get(_.emel);C&&p.delete(_.emel),y.push({..._,id:w,akses:!!C,aktif:C?!!C.aktif:_.aktif!==!1,lengkap:!0})}for(let w of p.values())y.push({id:w.emel,emel:w.emel,nama:w.nama||w.emel,akses:!0,aktif:!!w.aktif,lengkap:!1});return y.sort((w,_)=>Cr(w.nama,_.nama))}let S=[],L=p=>S.find(y=>y.id===p),T=p=>L(p)?.nama||(p?"Guru dipadam":"Belum ditugaskan"),Ue=()=>[...n.hrKelas].map(([p,y])=>({...y,id:p,hari:y.hari||[]})).sort((p,y)=>Cr(p.mula,y.mula)||Cr(p.nama,y.nama)),vn=(p,y)=>zn(p.mula)<zn(y.tamat)&&zn(y.mula)<zn(p.tamat),lo={rendah:"Sekolah rendah",menengah:"Sekolah menengah"},mc=p=>lo[p.tahap]?p.tahap:/tingkatan|menengah/i.test(p.nama||"")?"menengah":"rendah",gn=(p,y)=>(y==="menengah"?p?.kadarM||p?.kadar:p?.kadar||p?.kadarM)||0,fs=p=>we("fP","Kadar bayaran",`<select id="fP">${Object.entries(lo).map(([y,w])=>`<option value="${y}"${y===p?" selected":""}>${w}</option>`).join("")}</select>`,"full"),ps=(p,y)=>p.mula===y.mula&&p.tamat===y.tamat,ho=(p,y)=>p.guru?y.filter(w=>w.id!==p.id&&w.guru===p.guru&&w.hari.some(_=>p.hari.includes(_))&&vn(w,p)):[],Li=(p,y)=>ho(p,y).filter(w=>!ps(w,p)),Bo=(p,y)=>ho(p,y).filter(w=>ps(w,p)),Wn=p=>{let y=p.indexOf(" \xB7 ");return y<0?[p,""]:[p.slice(0,y),p.slice(y+3)]},An=p=>{if(p.length<2)return p[0]||"";let y=p.map(Wn),w=y[0][1];if(!w||y.some(C=>C[1].toLowerCase()!==w.toLowerCase()))return p.join(" + ");let _=y.map(C=>C[0].match(/^(.*\S) (\d+)$/));return(_.every(C=>C&&C[1]===_[0][1])?_[0][1]+" "+_.map(C=>C[2]).join(", "):y.map(C=>C[0]).join(", "))+" \xB7 "+w},gs=(p,y)=>{let w=new Map;for(let _ of io)for(let C of y)if(C.guru===p&&C.hari.includes(_)){let U=_+" "+C.mula+" "+C.tamat;(w.get(U)||w.set(U,{h:_,mula:C.mula,tamat:C.tamat,K:[]}).get(U)).K.push(C)}return[...w.values()]},fo=(p,y)=>gs(p,y).map(w=>({...w,C:y.filter(_=>!L(_.guru)?.aktif&&_.guru!==p&&_.hari.length===1&&_.hari[0]===w.h&&ps(_,w)&&!/^private/i.test(_.nama)&&w.K.some(C=>Wn(C.nama)[1]&&Wn(C.nama)[1].toLowerCase()===Wn(_.nama)[1].toLowerCase()))})).filter(w=>w.C.length);function Qn(p){let y=new Map;for(let w of p){let _=w.luar||!w.guru?w.id:[w.tarikh,w.guru,w.mula,w.tamat,w.status,w.ganti].join("|");(y.get(_)||y.set(_,[]).get(_)).push(w)}return[...y.values()].map(w=>{let _=w.find(C=>!C.gabung)||w[0];return{..._,utama:_.id,id:w.map(C=>C.id).join(","),nama:An(w.map(C=>C.nama)),bil:w.length}})}let Cc=(p,y)=>{for(let w of n.hrCuti.values())if(w.dari<=p&&p<=w.hingga&&(!w.kelas?.length||w.kelas.includes(y)))return w.sebab||"Cuti";return""};function ms(p,y=Ue(),w=null){let _=Er(p).getDay(),C=[],U=new Set;w??=[...n.hrSesi].filter(([,Z])=>Z.tarikh===p);let Q=new Map(w),pe=(Z,F,ue)=>{let Ee=F?.status?F:ue,Ne={id:Z,tarikh:p,kelas:ue?.id||F?.kelas||"",nama:F?.status?F.nama:ue.nama,guru:Ee.guru||"",mula:Ee.mula,tamat:Ee.tamat,luar:!!F?.luar,ganti:F?.ganti||"",tanda:!!F?.status,tahap:mc(Ee)};Ne.cuti=!F?.status&&ue?Cc(p,ue.id):"",Ne.status=F?.status||(Ne.cuti?"batal":""),Ne.jam=F&&F.mula===Ne.mula&&F.tamat===Ne.tamat?F.jam:NC(Ne.mula,Ne.tamat),Ne.ajar=Ne.status==="hadir"||Ne.status==="lewat"?Ne.guru:Ne.status==="tidak"?Ne.ganti:"",Ne.kadar=F?.kadar&&F.kadarGuru===Ne.ajar?F.kadar:gn(L(Ne.ajar),Ne.tahap),Ne.sen=Ne.ajar?Math.round(Ne.jam*Ne.kadar*100):0,U.add(Z),C.push(Ne)};for(let Z of y)if(Z.hari.includes(_)&&(!Z.sejak||Z.sejak<=p)){let F=p+"_"+Z.id;pe(F,Q.get(F),Z)}for(let[Z,F]of w)!U.has(Z)&&F.status&&pe(Z,F,null);C.sort((Z,F)=>Cr(Z.mula,F.mula)||Cr(Z.nama,F.nama));for(let Z of C){let F=Z.ajar?C.filter(ue=>ue.ajar===Z.ajar&&ps(ue,Z)).reduce((ue,Ee)=>Ee.kadar>ue.kadar?Ee:ue):Z;Z.gabung=F===Z?"":F.nama,Z.kira=Z.ajar&&F===Z?Z.jam:0,F!==Z&&(Z.sen=0)}return C}function po(p,y){let w=Ue(),_=new Map,C=[];for(let U of n.hrSesi){let Q=U[1].tarikh;Q>=p&&Q<=y&&(_.get(Q)||_.set(Q,[]).get(Q)).push(U)}for(let U=p;U<=y;U=xi(U,1))C.push(...ms(U,w,_.get(U)||[]));return C}function _r(p,y,w){let _={...p,...y},C=_.status==="hadir"||_.status==="lewat"?_.guru:_.status==="tidak"?_.ganti:"",U=n.hrSesi.get(p.id),Q=C?U?.kadar&&U.kadarGuru===C?U.kadar:gn(L(C),_.tahap):0,pe={tarikh:_.tarikh,kelas:_.kelas,nama:_.nama,guru:_.guru,mula:_.mula,tamat:_.tamat,status:_.status,ganti:_.ganti||"",tahap:_.tahap,jam:_.jam,kadar:Q,kadarGuru:Q?C:"",luar:_.luar};return Z=>Z.set(oe("hrSesi",p.id),pe)}let Cs=(p,y,w=S.filter(_=>_.aktif||_.id===p))=>`<option value="">${y}</option>`+w.map(_=>`<option value="${ee(_.id)}"${_.id===p?" selected":""}>${ee(_.nama)}${_.aktif?"":" (tidak aktif)"}</option>`).join("")+(p&&!L(p)?`<option value="${ee(p)}" selected>Guru dipadam</option>`:"");function Ec(p,y){let w=S.filter(_=>_.aktif&&_.id!==p.guru||_.id===p.ganti);return`<select data-ganti="${ee(p.id)}" data-f="ganti${ee(p.id)}" aria-label="Guru ganti untuk ${ee(p.nama)}, ${fc(p.tarikh)}"><option value="">Tiada guru ganti</option>`+w.map(_=>{let C=y.some(U=>U.id!==p.id&&vn(U,p)&&!(ps(U,p)&&U.guru===p.guru)&&(U.ajar===_.id||!U.status&&U.guru===_.id));return`<option value="${ee(_.id)}"${_.id===p.ganti?" selected":""}>${ee(_.nama)}${C?" (ada kelas lain)":""}</option>`}).join("")+(p.ganti&&!L(p.ganti)?`<option value="${ee(p.ganti)}" selected>Guru dipadam</option>`:"")+"</select>"}let Sn=(p,y)=>`<div class="stat"><b>${p}</b><span>${y}</span></div>`,ht=(p,y="")=>`<span class="htag ${y}">${p}</span>`,St=p=>PC(p.mula)+" \u2013 "+PC(p.tamat),yr=p=>`<p class="card">${p}</p>`,it={utama(){let p=Je(),y=ms(p),w=Ue(),{L:_,baki:C}=Es(p.slice(0,7)),U=S.filter(F=>F.aktif),Q=w.filter(F=>!L(F.guru)?.aktif).length,pe=U.filter(F=>!gn(F)).length,Z=[];return C&&Z.push([`${C} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"',"Tanda"]),Q&&Z.push([`${Q} kelas perlu guru`,'data-papar="jadual"',"Tugaskan"]),pe&&Z.push([`${pe} guru aktif belum ada kadar sejam`,'data-papar="guru"',"Lengkapkan"]),w.length||Z.push(["Belum ada kelas dalam jadual",'data-papar="jadual"',"Tambah kelas"]),`<div class="stats">${Sn(U.length,"guru aktif")}${Sn(y.filter(F=>F.status!=="batal").length,"kelas hari ini")}${Sn(bn(Math.round(_.reduce((F,ue)=>F+ue.jam,0)*100)/100),"jam mengajar bulan ini")}${Sn(pn(_.reduce((F,ue)=>F+ue.sen,0)),"bayaran "+Vi(p.slice(0,7))+" setakat ini")}</div>
  <div class="hgrid" style="margin-top:24px">${Z.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${Z.map(([F,ue,Ee])=>`<div class="hganti hlaku"><span>${F}</span><button class="hpaut" type="button" ${ue}>${Ee}</button></div>`).join("")}</div></article>`:""}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${Qn(y).map(F=>`<div class="hganti hlaku"><div><b>${ee(F.nama)}</b><div class="small">${St(F)} \xB7 ${ee(T(F.guru))}${F.ajar&&F.ajar!==F.guru?", diganti "+ee(T(F.ajar)):""}</div></div>${ht(F.cuti?"Cuti":vB[F.status]||"Belum ditanda",F.status==="hadir"?"ok":F.status==="tidak"?"me":F.status?"am":"")}</div>`).join("")||'<p class="small">Tiada kelas hari ini.</p>'}</div>${y.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':""}</article></div>`},guru(){let p=Ue(),y=S.filter(C=>C.aktif),w=S.length-y.length,_=S.filter(C=>l==="semua"||C.aktif===(l==="aktif"));return`<div class="stats">${Sn(y.length,"guru aktif")}${Sn(w,"guru tidak aktif")}${Sn(p.length,"kelas")}${Sn(p.filter(C=>!L(C.guru)?.aktif).length,"kelas perlu guru")}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[["aktif","Aktif"],["tidak","Tidak aktif"],["semua","Semua"]].map(([C,U])=>`<button type="button" data-tapis="${C}" data-f="t${C}" aria-pressed="${l===C}">${U}</button>`).join("")}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${_.map(C=>{let U=p.filter(F=>F.guru===C.id),Q=gs(C.id,p),pe=Q.reduce((F,ue)=>F+NC(ue.mula,ue.tamat),0),Z=C.aktif?fo(C.id,p):[];return`<article class="hkad"><div class="hkh"><h3>${ee(C.nama)}</h3>${C.aktif?ht("Aktif","ok"):ht("Tidak aktif")}</div>
   <dl><dt>Subjek</dt><dd>${ee(C.subjek)||"\u2013"}</dd><dt>Telefon</dt><dd>${C.tel?`<a href="tel:${ee(C.tel.replace(/[^\d+]/g,""))}">${ee(C.tel)}</a>`:"\u2013"}</dd><dt>Kadar sejam</dt><dd>${gn(C)?C.kadar&&C.kadarM&&C.kadar!==C.kadarM?`Rendah ${pn(Math.round(C.kadar*100))}<br>Menengah ${pn(Math.round(C.kadarM*100))}`:pn(Math.round(gn(C)*100))+' <span class="small">(rendah dan menengah)</span>':"Belum ditetapkan"}</dd><dt>Kelas</dt><dd>${U.length?bn(pe)+" jam seminggu":"Belum ditugaskan"}</dd><dt>App bacaan</dt><dd>${C.akses?ee(C.emel):"Tiada"}</dd>${C.catatan?`<dt>Catatan</dt><dd>${ee(C.catatan)}</dd>`:""}</dl>
   ${Q.length?`<div>${Q.map(F=>`<div class="hganti hlaku"><div><b>${ee(An(F.K.map(ue=>ue.nama)))}</b><div class="small">${Jn[F.h]}, ${St(F)}</div></div>${F.K.length>1?ht("Gabung","am"):""}</div>`).join("")}</div>`:""}
   ${Z.length?`<div class="hcad"><b>Boleh digabung</b>${Z.map(F=>`<div><span>${ee(An([...F.K,...F.C].map(ue=>ue.nama).sort(Cr)))}<span class="small">${Jn[F.h]}, ${St(F)}</span></span><button class="btn sun" type="button" data-gabung="${ee(F.C.map(ue=>ue.id).join(","))}" data-g="${ee(C.id)}">Gabungkan</button></div>`).join("")}</div>`:""}
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${ee(C.id)}">${C.lengkap?"Edit":"Lengkapkan maklumat"}</button>${C.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${ee(C.id)}">Tugaskan kelas</button>${C.lengkap?`<button class="btn alt" type="button" data-borang="surat" data-id="${ee(C.id)}">Surat pelantikan</button>`:""}`:""}<button class="${C.aktif?"del":"btn"}" type="button" data-status="${ee(C.id)}">${C.aktif?"Nyahaktifkan":"Aktifkan semula"}</button></div></article>`}).join("")}</div>${_.length?"":yr(S.length?"Tiada guru dalam senarai ini.":'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},jadual(){return`<div class="hchip hcara" role="group" aria-label="Paparan jadual">${[["bulan","Bulan"],["minggu","Minggu"]].map(([y,w])=>`<button type="button" data-cara="${y}" data-f="cara${y}" aria-pressed="${N===y}">${w}</button>`).join("")}</div>`+(N==="bulan"?RB():it.jadualMinggu())},jadualMinggu(){let p=Ue(),y=p.filter(w=>!h||(h==="-"?!L(w.guru)?.aktif:w.guru===h));return`<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${S.map(w=>`<option value="${ee(w.id)}"${h===w.id?" selected":""}>${ee(w.nama)}</option>`).join("")}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${y.length?`<div class="hminggu">${io.map(w=>{let _=y.filter(C=>C.hari.includes(w));return`<div class="hhari${_.length?"":" kos"}"><h3>${Jn[w]}</h3>${_.map(C=>{let U=L(C.guru),Q=Li({...C,hari:[w]},p);return`<button type="button" class="hsesi" data-borang="kelas" data-id="${ee(C.id)}" aria-label="Edit ${ee(C.nama)}, ${Jn[w]} ${St(C)}, ${ee(T(C.guru))}"><span class="small">${St(C)}</span><b>${ee(C.nama)}</b><span>${ee(T(C.guru))}</span>${C.guru&&!U?.aktif||!C.guru?ht("Perlu guru","me"):""}${Q.length?ht("Bertindih","me"):""}${Bo({...C,hari:[w]},p).length?ht("Gabungan","am"):""}</button>`}).join("")||'<p class="small">Tiada kelas</p>'}</div>`}).join("")}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:yr(p.length?"Tiada kelas untuk pilihan ini.":"Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.")}`},hadir(){let p=ms(d),y=Qn(p),w=y.filter(C=>!C.status&&L(C.guru)?.aktif).length,_=d>Je();return`<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">\u2039</button><input type="date" id="hhT" data-f="hhT" value="${d}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">\u203A</button>${d!==Je()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':""}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${ao(d)}</h2>${_&&p.length?'<p class="small">Tarikh ini belum tiba. Jika guru sudah maklum tidak dapat hadir, tanda Tidak hadir dan pilih guru ganti awal.</p>':""}
  ${w&&!_?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${w} yang belum ditanda sebagai hadir</button></div>`:""}
  ${y.map(C=>`<article class="hrow"><div class="hinfo"><span class="small">${St(C)}</span><b>${ee(C.nama)}</b><span>${ee(T(C.guru))} ${C.bil>1?ht("Gabung","am"):""}${C.cuti?ht("Cuti: "+ee(C.cuti),"me"):""}${C.luar?ht("Luar jadual"):""}${!C.tanda&&!L(C.guru)?.aktif?ht("Perlu guru","me"):""}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${ee(T(C.guru))} untuk ${ee(C.nama)}">${Object.entries(vB).map(([U,Q])=>`<button type="button" data-tanda="${U}" data-s="${ee(C.id)}" data-f="${U+ee(C.id)}" aria-pressed="${C.status===U}"${_&&U!=="tidak"&&U!=="batal"?" disabled":""}>${Q}</button>`).join("")}</div>
   <div class="hlagi">${C.status==="tidak"?`<div><span class="lbl">Guru ganti</span>${Ec(C,p)}</div>`:""}${C.gabung?`<p class="small">${ee(T(C.ajar))}: kelas gabungan dengan ${ee(C.gabung)}. Bayaran dikira sekali sahaja.</p>`:C.ajar?`<div class="hjam"><label class="lbl" for="j${ee(C.id)}">Jam dibayar</label><input id="j${ee(C.id)}" data-jam="${ee(C.utama)}" data-f="j${ee(C.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${bn(C.jam)}"></div><p class="small">${ee(T(C.ajar))}: ${C.kadar?`${bn(C.jam)} jam \xD7 ${pn(Math.round(C.kadar*100))} = <b>${pn(C.sen)}</b>`:"kadar sejam belum ditetapkan"}</p>`:""}</div></div></article>`).join("")||yr("Tiada kelas dalam jadual pada hari ini.")}`},bayar(){let{L:p,baki:y}=Es(),w=[],_=new Date;for(let U=0;U<24;U++){let Q=new Date(_.getFullYear(),_.getMonth()-U,1);w.push(oo(Q).slice(0,7))}let C=p.reduce((U,Q)=>[U[0]+Q.n,U[1]+Q.jam,U[2]+Q.sen],[0,0,0]);return`<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${w.map(U=>`<option value="${U}"${U===m?" selected":""}>${Vi(U)}</option>`).join("")}</select></div>${p.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':""}</div>
  ${y?`<p class="card"><b>${y} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:""}
  ${p.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${p.map(U=>`<tr><td><b>${ee(T(U.id))}</b></td><td>${U.n}</td><td>${U.ganti}</td><td>${bn(U.jam)}</td><td><b>${pn(U.sen)}</b>${U.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':""}</td><td><button class="hpaut" type="button" data-butir="${ee(U.id)}">Butiran</button></td></tr>`).join("")}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${C[0]}</td><td>${p.reduce((U,Q)=>U+Q.ganti,0)}</td><td>${bn(C[1])}</td><td><b>${pn(C[2])}</b></td><td></td></tr></tfoot></table>`:yr("Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.")}
  <p class="small">Bayaran = jam mengajar yang dihadiri \xD7 kadar sejam. Guru yang tidak hadir tidak dibayar bagi sesi itu. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},prestasi(){let p=Je(),y=po(xi(p,-89),p),w=S.filter(C=>C.aktif),_=(C,U)=>U?Math.round(C/U*100)+"%":"\u2013";return`<div class="hbar"><h2 class="hh2">Bintang daripada pelajar</h2>${w.length?'<button class="btn" type="button" data-borang="bintang">Minta bintang pelajar</button>':""}</div>
  <p class="small">Pilih guru, kemudian hulurkan telefon kepada pelajar. Pelajar hanya nampak skrin bintang, dan namanya tidak disimpan.</p>
  ${w.length?`<div class="hgrid">${w.map(C=>{let U=y.filter(Ee=>Ee.guru===C.id),Q=U.filter(Ee=>Ee.status==="hadir").length,pe=U.filter(Ee=>Ee.status==="lewat").length,Z=U.filter(Ee=>Ee.status==="tidak").length,F=y.filter(Ee=>Ee.ajar===C.id),ue=_c(C.id);return`<article class="hkad"><h3>${ee(C.nama)}</h3>${ue.jum?`<div class="hbtg"><b>${ue.purata.toFixed(1)}</b><div>${PB(ue.purata)}<span class="small">${ue.jum} pelajar menilai</span></div></div>
   <div class="hbar5">${[5,4,3,2,1].map(Ee=>`<span>${Ee} \u2605</span><i><u style="width:${ue.n[Ee-1]/ue.jum*100}%"></u></i><span>${ue.n[Ee-1]}</span>`).join("")}</div>`:'<p class="small">Belum ada bintang.</p>'}
   <dl class="hn"><dt>Kehadiran</dt><dd>${_(Q+pe,Q+pe+Z)}</dd><dt>Tepat masa</dt><dd>${_(Q,Q+pe)}</dd><dt>Jam mengajar</dt><dd>${bn(F.reduce((Ee,Ne)=>Ee+Ne.kira,0))}</dd><dt>Kelas ganti diambil</dt><dd>${F.filter(Ee=>Ee.guru!==C.id&&!Ee.gabung).length}</dd></dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="bintang" data-id="${ee(C.id)}">Minta bintang</button>${ue.jum?`<button class="hpaut" type="button" data-borang="rekodB" data-id="${ee(C.id)}">Lihat rekod</button>`:""}</div></article>`}).join("")}</div><p class="small">Bintang dikira daripada semua rekod. Kehadiran dan jam mengajar ialah untuk 90 hari lepas. Kelas batal tidak menjejaskan peratus kehadiran.</p>`:yr("Belum ada guru aktif.")}`},tetapan(){let{P:p,T:y}=Y(),w=(C,U)=>`<dt>${C}</dt><dd>${U?ee(U).replace(/\n/g,"<br>"):'<span class="small">Belum diisi</span>'}</dd>`,_=(C,U,Q,pe)=>`<article class="hkad"><h3>${C}</h3><p class="small">${U}</p>${pe}<div class="acts"><button class="btn alt" type="button" data-borang="${Q}">Ubah</button></div></article>`;return`<h2 class="hh2">Tetapan</h2><div class="hgrid">${_("Maklumat pusat","Dipaparkan di atas app dan pada kepala surat.","pusat",`<dl>${w("Nama",p.nama)+w("Alamat",p.alamat)+w("Telefon",p.tel)+w("E-mel",p.emel)+w("Laman web",p.web)+w("No. daftar",p.daftar)}</dl>`)}
  ${_("Surat pelantikan","Penandatangan dan butiran asas bagi setiap surat.","penanda",`<dl>${w("Ditandatangani oleh",y.nama)+w("Jawatan",y.jawatan)+w("Jawatan tutor",y.jawatanT)+w("Rujukan",Bt(y))}</dl>`)}
  ${_("Terma pelantikan","Dimasukkan dalam setiap surat baharu.","terma",`<ol class="hterma">${y.terma.map(C=>`<li>${ee(C)}</li>`).join("")}</ol>`)}</div>
  <p class="small">Perubahan digunakan untuk surat baharu. Surat yang sudah dimuat turun tidak berubah.</p>`}},Bt=p=>`${p.awalan}/${Je().slice(0,4)}/${String((p.bil||0)+1).padStart(3,"0")}`,Fi=()=>`<div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${S.map(p=>`<option value="${ee(p.id)}"${h===p.id?" selected":""}>${ee(p.nama)}</option>`).join("")}</select></div>`;function RB(){let p=O+"-01",y=Er(p),w=oo(new Date(y.getFullYear(),y.getMonth()+1,0)),_=Je(),C=new Map;for(let F of po(p,w))(!h||(h==="-"?!F.status&&!L(F.guru)?.aktif:F.guru===h||F.ganti===h))&&(C.get(F.tarikh)||C.set(F.tarikh,[]).get(F.tarikh)).push(F);for(let[F,ue]of C)C.set(F,Qn(ue));J.slice(0,7)!==O&&(J=_.slice(0,7)===O?_:p);let U=[];for(let F=0;F<(y.getDay()+6)%7;F++)U.push("<i></i>");for(let F=p;F<=w;F=xi(F,1)){let ue=C.get(F)||[],Ee=ue.filter(Cn=>Cn.status!=="batal").length,Ne=ue.some(Cn=>Cn.cuti);U.push(`<button type="button" data-tkh="${F}" data-f="t${F}" class="${F===_?"kini ":""}${ue.length?"ada":""}" aria-pressed="${F===J}" aria-label="${ao(F)}, ${Ee?Ee+" kelas":"tiada kelas"}${Ne?", ada cuti":""}"><b>${+F.slice(8)}</b>${ue.length?`${Ne?"<u>Cuti</u>":""}${Ee?`<em>${Ee}</em>`:""}${ue.slice(0,3).map(Cn=>`<span class="${Cn.status==="batal"?"btl":""}">${PC(Cn.mula).split(" ")[0]} ${ee(Cn.nama)}</span>`).join("")}${ue.length>3?`<span class="lg">+${ue.length-3} lagi</span>`:""}`:""}</button>`)}let Q=[...n.hrCuti].filter(([,F])=>F.dari<=w&&F.hingga>=p).sort((F,ue)=>Cr(F[1].dari,ue[1].dari)),pe=C.get(J)||[],Z=[...C.values()].reduce((F,ue)=>F+ue.filter(Ee=>Ee.status!=="batal").length,0);return`<div class="hbar">${Fi()}<div class="acts"><button class="btn alt" type="button" data-borang="cuti">Tanda cuti</button><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div></div>
  <div class="hblnh"><button class="btn alt" type="button" data-bln="-1" data-f="b-" aria-label="Bulan sebelum">\u2039</button><h2 class="hh2" aria-live="polite">${Vi(O)}</h2><button class="btn alt" type="button" data-bln="1" data-f="b+" aria-label="Bulan selepas">\u203A</button>${O!==_.slice(0,7)?'<button class="hpaut" type="button" data-bln="0" data-f="b0">Bulan ini</button>':""}<span class="small">${Z} kelas dalam bulan ini</span></div>
  <div class="hkal"><div class="hkalh" aria-hidden="true">${io.map(F=>`<span>${Jn[F].slice(0,3)}</span>`).join("")}</div><div class="hkalg">${U.join("")}</div></div>
  <section class="hharian"><div class="hkh"><h3>${ao(J)}</h3>${pe.length?'<button class="btn alt" type="button" data-kehadiran>Buka di Kehadiran</button>':""}</div>
  ${pe.length?pe.map(F=>`<div class="hganti hlaku"><div><b>${ee(F.nama)}</b><div class="small">${St(F)}</div><div>${ee(T(F.guru))}${F.ganti?` <span class="small">diganti oleh ${ee(T(F.ganti))}</span>`:""}</div></div><div>${F.cuti?ht("Cuti","me"):F.status?ht(vB[F.status],F.status==="hadir"?"ok":F.status==="lewat"?"am":"me"):F.bil>1?ht("Gabung","am"):""}</div></div>`).join(""):'<p class="small">Tiada kelas pada tarikh ini.</p>'}</section>
  ${Q.length?`<section class="hharian"><h3>Cuti dalam bulan ini</h3>${Q.map(([F,ue])=>`<div class="hganti hlaku"><div><b>${ee(ue.sebab||"Cuti")}</b><div class="small">${ue.dari===ue.hingga?ao(ue.dari):fc(ue.dari)+" \u2013 "+fc(ue.hingga)}</div><div>${ue.kelas?.length?ee(ue.kelas.map(Ee=>n.hrKelas.get(Ee)?.nama).filter(Boolean).join(", "))||"Kelas dipadam":"Semua kelas"}</div></div><button class="btn alt" type="button" data-borang="cuti" data-id="${ee(F)}">Ubah</button></div>`).join("")}</section>`:""}
  <p class="small">Untuk mengubah hari, masa atau guru sesuatu kelas, buka paparan Minggu. Perubahan itu digunakan pada setiap minggu.</p>`}let _c=p=>{let y=[0,0,0,0,0];for(let _ of n.hrPrestasi.values())_.guru===p&&_.n?.forEach((C,U)=>y[U]+=C);let w=y.reduce((_,C)=>_+C,0);return{n:y,jum:w,purata:w?y.reduce((_,C,U)=>_+C*(U+1),0)/w:0}},PB=p=>`<span class="hstar" role="img" aria-label="${p.toFixed(1)} daripada 5 bintang" style="--p:${p*20}%">\u2605\u2605\u2605\u2605\u2605</span>`,rn=null;function yc(p){rn={id:Bc(),guru:p,tarikh:Je(),n:[0,0,0,0,0],pilih:0,terima:!1},Mi();let y=ke("hrBtg");y.open||y.showModal()}let go=(p,y)=>{let w={guru:p.guru,tarikh:p.tarikh,n:[...p.n]};A([_=>_.set(oe("hrPrestasi",p.id),w)],y)};function Mi(){let p=rn;ke("hrBtg").innerHTML=`<div class="bisi">${p.terima?'<div class="bbesar" aria-hidden="true">\u2605</div><h2 id="hrBtgH">Terima kasih!</h2><p>Hulurkan telefon kepada pelajar seterusnya.</p><button class="btn sun" type="button" data-b="lagi">Pelajar seterusnya</button>':`<h2 id="hrBtgH">Adakah anda suka belajar dengan ${ee(T(p.guru))}?</h2><div class="bpilih" role="group" aria-label="Pilih bintang">${PT.map((y,w)=>`<button type="button" data-b="${w+1}" class="${w<p.pilih?"on":""}" aria-pressed="${p.pilih===w+1}" aria-label="${w+1} bintang, ${y}">\u2605</button>`).join("")}</div><p class="bnama" role="status">${p.pilih?PT[p.pilih-1]:"Tekan bintang"}</p><button class="btn sun" type="button" data-b="hantar"${p.pilih?"":" disabled"}>Hantar</button>`}</div>
  <div class="bkaki"><span>${p.n.reduce((y,w)=>y+w,0)} pelajar sudah menilai</span><button type="button" data-b="keluar">Tekan lama untuk keluar</button></div>`}{let p=ke("hrBtg"),y=0,w=()=>{clearTimeout(y),y=0},_=()=>{y||(y=setTimeout(()=>{y=0;let C=rn,U=C.n.reduce((Q,pe)=>Q+pe,0);rn=null,p.close(),U&&go(C,`${U} penilaian pelajar disimpan.`),mn()},1500))};p.addEventListener("click",C=>{let U=C.target.closest("[data-b]")?.dataset.b,Q=rn;if(!(!Q||!U||U==="keluar")){if(U==="lagi")Q.terima=!1,Q.pilih=0;else if(U==="hantar"){if(!Q.pilih||Q.terima)return;Q.n[Q.pilih-1]++,Q.terima=!0,go(Q)}else Q.pilih=+U;Mi(),p.querySelector(Q.terima?"[data-b=lagi]":`[data-b="${Q.pilih||1}"]`)?.focus()}}),p.addEventListener("pointerdown",C=>{C.target.closest("[data-b=keluar]")&&_()});for(let C of["pointerup","pointercancel","pointerleave","keyup"])p.addEventListener(C,w);p.addEventListener("keydown",C=>{(C.key==="Enter"||C.key===" ")&&C.target.closest("[data-b=keluar]")&&_()}),p.addEventListener("contextmenu",C=>C.preventDefault()),p.addEventListener("cancel",C=>C.preventDefault()),p.addEventListener("close",()=>{rn&&p.showModal()})}let Vi=p=>kC[+p.slice(5)-1]+" "+p.slice(0,4);function Es(p=m){let y=Je(),w=p+"-01",_=Er(w),C=oo(new Date(_.getFullYear(),_.getMonth()+1,0)),U=po(w,C<y?C:y),Q=new Map;for(let Z of U)if(Z.ajar){let F=Q.get(Z.ajar)||Q.set(Z.ajar,{id:Z.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(Z.ajar);if(F.S.push(Z),Z.gabung)continue;F.n++,F.jam+=Z.kira,F.sen+=Z.sen,Z.ajar!==Z.guru&&F.ganti++,Z.kadar||F.tiada++}let pe=Qn(U.filter(Z=>!Z.status&&Z.tarikh<y));return{L:[...Q.values()].sort((Z,F)=>Cr(T(Z.id),T(F.id))),baki:pe.length,pertama:pe[0]?.tarikh}}let mn=()=>{clearTimeout(g),g=setTimeout(Rt,30)};function Rt(){if(!document.documentElement.hasAttribute("data-masuk"))return;S=x();let p=Object.values(s).find(_=>_.ralat),y=Object.values(s).some(_=>!_.ok);ke("hrStat").textContent=p?"Data guru tidak dapat dibaca ("+p.ralat+"). Buka semula app.":y?navigator.onLine?"Memuatkan data guru\u2026":"Tiada internet. Data yang dipaparkan mungkin belum lengkap.":"",ke("hrPusat").textContent=Y().P.nama,ke("hrGear").setAttribute("aria-current",c==="tetapan"?"page":"false"),ke("hrTab").innerHTML=NT.filter(([_])=>_!=="tetapan").map(([_,C])=>`<button type="button" data-papar="${_}" data-f="p${_}" ${c===_?'aria-current="page"':""}>${C}</button>`).join("");{let _=document.querySelector("#hrTab [aria-current]"),C=ke("hrTab");_&&C.scrollWidth>C.clientWidth&&(C.scrollLeft=_.offsetLeft-(C.clientWidth-_.offsetWidth)/2)}let w=document.activeElement?.dataset?.f;ke("hrIsi").innerHTML=it[c](),w&&[...document.querySelectorAll("#guru [data-f]")].find(_=>_.dataset.f===w)?.focus({preventScroll:!0})}let we=(p,y,w,_="")=>`<div class="${_}"><label class="lbl" for="${p}">${y}</label>${w}</div>`,mo=p=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${io.map(y=>`<label><input type="checkbox" name="hari" value="${y}"${p.includes(y)?" checked":""}><span>${Jn[y]}</span></label>`).join("")}</fieldset>`;function Pt(p,y,w,_=""){I=w,ke("hrDlg").innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${p}</h2><div class="grid2">${y}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${w?'<button class="btn" type="submit">Simpan</button>':""}<button class="btn alt" type="button" data-tutup>${w?"Batal":"Tutup"}</button>${_}</div></form>`,ke("hrDlg").open||ke("hrDlg").showModal()}let he=p=>ke(p).value.trim(),Gi=(p,y,w=2)=>`<textarea id="${p}" rows="${w}" maxlength="3000">${ee(y)}</textarea>`,at=(p,y,w="")=>`<input id="${p}" maxlength="120" value="${ee(y)}" ${w}>`,Co=(p,y)=>A([w=>w.set(oe("hrTetapan","surat"),{...n.hrTetapan.get("surat"),...p})],y),wr={guru(p){let y=L(p)||{aktif:!0},w=p&&y.lengkap&&!y.akses&&![...n.hrKelas.values(),...n.hrSesi.values(),...n.hrPrestasi.values()].some(_=>_.guru===p||_.ganti===p);Pt(p?"Maklumat guru":"Tambah guru",we("fN","Nama guru",`<input id="fN" required maxlength="60" value="${ee(y.nama)}">`,"full")+we("fT","Telefon",`<input id="fT" type="tel" maxlength="20" value="${ee(y.tel)}" placeholder="Contoh: 0123456789">`)+we("fS","Subjek diajar",`<input id="fS" maxlength="120" value="${ee(y.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+we("fM","Tarikh mula bekerja",`<input id="fM" type="date" value="${ee(y.mula)}">`,"full")+[["fK","Kadar sejam sekolah rendah (RM)",y.kadar,25],["fKM","Kadar sejam sekolah menengah (RM)",y.kadarM,35]].map(([_,C,U,Q])=>we(_,C,`<input id="${_}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${U||""}" placeholder="Contoh: ${Q}">`)).join("")+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'+we("fE","E-mel Google (pilihan)",`<input id="fE" type="email" autocapitalize="none" value="${ee(y.emel)}"${y.akses?" readonly":""} placeholder="nama@gmail.com">`,"full")+(y.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':'<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>')+we("fC","Catatan (pilihan)",`<textarea id="fC" rows="2" maxlength="500">${ee(y.catatan)}</textarea>`,"full"),()=>{let _=he("fN"),C=he("fE").toLowerCase(),U=!!ke("fA")?.checked;if(!_)return"Isi nama guru.";if(C&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(C))return"E-mel tidak lengkap.";if(U&&!C)return"Isi e-mel Google untuk membenarkan log masuk.";if(C&&S.some(F=>F.id!==p&&F.emel===C))return"E-mel ini sudah digunakan oleh guru lain.";if(U&&C===e)return"Ini akaun utama. Ia sudah ada akses.";let Q={};for(let F of["ic","alamat","namaPenuh","rujukan"])y[F]&&(Q[F]=y[F]);let pe={...Q,nama:_,tel:he("fT"),kadar:Math.round((+he("fK")||0)*100)/100,kadarM:Math.round((+he("fKM")||0)*100)/100,subjek:he("fS"),mula:he("fM"),emel:C,catatan:he("fC"),aktif:y.aktif},Z=[F=>F.set(oe("hrGuru",p||Bc()),pe)];(U||y.akses&&_!==y.nama)&&Z.push(F=>F.set(ki(r,"guru",C),{nama:_,aktif:y.aktif})),A(Z,`Maklumat ${_} disimpan.`+(U?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${C}.`:"")),p||(l="aktif")},w?`<button class="del" type="button" data-padam="hrGuru" data-id="${ee(p)}">Padam guru</button>`:"")},pusat(){let{P:p}=Y();Pt("Maklumat pusat",we("fN","Nama pusat",at("fN",p.nama,"required"),"full")+we("fA","Alamat",Gi("fA",p.alamat,3),"full")+we("fT","Telefon",at("fT",p.tel,'type="tel"'))+we("fE","E-mel (pilihan)",at("fE",p.emel,'type="email"'))+we("fW","Laman web (pilihan)",at("fW",p.web))+we("fD","No. pendaftaran (pilihan)",at("fD",p.daftar)),()=>{if(!he("fN"))return"Isi nama pusat.";A([y=>y.set(oe("hrTetapan","pusat"),{nama:he("fN"),alamat:he("fA"),tel:he("fT"),emel:he("fE"),web:he("fW"),daftar:he("fD")})],"Maklumat pusat disimpan.")})},penanda(){let{T:p}=Y();Pt("Surat pelantikan",we("fN","Nama penandatangan",at("fN",p.nama),"full")+we("fJ","Jawatan penandatangan",at("fJ",p.jawatan,"required"))+we("fT","Jawatan tutor",at("fT",p.jawatanT,"required"))+we("fR","Awalan rujukan",at("fR",p.awalan,"required"),"full")+'<p class="small full" style="margin:0">Tahun dan nombor surat ditambah sendiri selepas awalan.</p>',()=>{if(!he("fJ")||!he("fT")||!he("fR"))return"Lengkapkan jawatan dan awalan rujukan.";Co({nama:he("fN"),jawatan:he("fJ"),jawatanT:he("fT"),awalan:he("fR").replace(/\/+$/,"")},"Tetapan surat disimpan.")})},terma(){let{T:p}=Y();Pt("Terma pelantikan",we("fX","Satu baris untuk satu terma",Gi("fX",p.terma.join(`
`),12),"full")+'<p class="small full" style="margin:0">Kosongkan semua untuk kembali kepada terma asal.</p>',()=>Co({terma:he("fX").split(`
`).map(y=>y.trim()).filter(Boolean)},"Terma disimpan."))},surat(p){let y=L(p),{P:w,T:_}=Y(),C=gs(p,Ue()),U=[!w.alamat&&"alamat pusat",!w.tel&&"telefon pusat",!_.nama&&"nama penandatangan"].filter(Boolean);OT().catch(()=>{}),Pt("Surat pelantikan: "+ee(y.nama),we("uN","Nama penuh tutor",at("uN",y.namaPenuh||y.nama,"required"),"full")+we("uI","No. kad pengenalan (pilihan)",at("uI",y.ic,'inputmode="numeric"'))+we("uJ","Jawatan",at("uJ",_.jawatanT,"required"))+we("uA","Alamat tutor (pilihan)",Gi("uA",y.alamat),"full")+we("uM","Mula bertugas",`<input id="uM" type="date" required value="${ee(y.mula||Je())}">`)+we("uH","Tamat (pilihan)",'<input id="uH" type="date">')+we("uT","Tarikh surat",`<input id="uT" type="date" required value="${Je()}">`)+we("uR","No. rujukan",at("uR",y.rujukan||Bt(_),"required"))+(C.length?`<label class="full hcek"><input type="checkbox" id="uK" checked><span>Sertakan jadual kelas (${C.length} sesi seminggu)</span></label>`:"")+(U.length?`<p class="card full" style="margin:0">Belum diisi: ${U.join(", ")}. <button class="hpaut" type="button" data-papar="tetapan">Buka Tetapan</button></p>`:""),()=>{let Q=gn(y);if(!Q)return"Kadar sejam guru ini belum diisi. Isi dahulu di Edit.";let pe=he("uM"),Z=he("uH");if(!he("uN")||!he("uJ")||!he("uR")||!pe||!he("uT"))return"Lengkapkan nama, jawatan, tarikh dan rujukan.";if(Z&&Z<pe)return"Tarikh tamat mesti selepas tarikh mula.";let F=Ee=>pn(Math.round(Ee*100))+" sejam",ue={pusat:w.nama,alamatP:w.alamat.replace(/[\s,]*\n\s*/g,", "),telP:w.tel,emelP:w.emel,webP:w.web,daftar:w.daftar,tt:_.nama,ttJ:_.jawatan,terma:_.terma,ruj:he("uR"),tarikh:he("uT"),nama:he("uN"),ic:he("uI"),alamat:he("uA"),jawatan:he("uJ"),mula:pe,tamat:Z,subjek:y.subjek,kadar:y.kadar&&y.kadarM&&y.kadar!==y.kadarM?[["Kadar sekolah rendah",F(y.kadar)],["Kadar sekolah menengah",F(y.kadarM)]]:[["Kadar bayaran",F(Q)]],kelas:ke("uK")?.checked?C.map(Ee=>[Jn[Ee.h],St(Ee),An(Ee.K.map(Ne=>Ne.nama))]):[]};A([Ee=>Ee.update(oe("hrGuru",p),{namaPenuh:ue.nama,ic:ue.ic,alamat:ue.alamat,rujukan:ue.ruj}),...y.rujukan?[]:[Ee=>Ee.set(oe("hrTetapan","surat"),{...n.hrTetapan.get("surat"),bil:(_.bil||0)+1})]],"Menyediakan surat\u2026"),OT().then(Ee=>Dr(`Surat pelantikan ${ue.nama.replace(/[^\p{L}\p{N} ]/gu,"")}.pdf`,IP(Ee,ue),"application/pdf")).catch(()=>v("Surat tidak dapat dibuat. Semak internet, kemudian cuba lagi."))}),ke("hrForm").querySelector("[type=submit]").textContent="Muat turun PDF"},tugas(p){let y=L(p),w=Ue();if(!w.length){wr.kelas("",p);return}Pt("Tugaskan kelas kepada "+ee(y.nama),`<p class="small full" style="margin:0">Kelas pada hari dan masa yang sama menjadi kelas gabung, dan dibayar sekali.</p><fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${w.map(_=>`<label class="hcek"><input type="checkbox" name="kls" value="${ee(_.id)}"${_.guru===p?" checked":""}><span><b>${ee(_.nama)}</b><br><span class="small">${io.filter(C=>_.hari.includes(C)).map(C=>Jn[C]).join(", ")}, ${St(_)}${_.guru===p?"":" \xB7 kini: "+ee(T(_.guru))}</span></span></label>`).join("")}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${ee(p)}">Tambah kelas baharu untuk guru ini</button></div>`,()=>{let _=new Set([...document.querySelectorAll("#hrForm [name=kls]:checked")].map(Q=>Q.value)),C=w.filter(Q=>_.has(Q.id)!==(Q.guru===p)),U=w.map(Q=>({...Q,guru:_.has(Q.id)?p:Q.guru===p?"":Q.guru}));for(let Q of U)if(Q.guru===p){let pe=Li(Q,U)[0];if(pe)return`Masa bertindih: ${Q.nama} dan ${pe.nama}.`}C.length&&A(C.map(Q=>pe=>pe.update(oe("hrKelas",Q.id),{guru:_.has(Q.id)?p:""})),`Tugasan kelas ${y.nama} dikemas kini.`)})},kelas(p,y=""){let w=Ue().find(_=>_.id===p)||{hari:[],guru:y||(h==="-"?"":h),mula:"20:00",tamat:"21:00",sejak:Je()};Pt(p?"Edit kelas":"Tambah kelas",we("fN","Nama kelas",`<input id="fN" required maxlength="60" value="${ee(w.nama)}" placeholder="Contoh: Phonics A">`,"full")+we("fG","Guru",`<select id="fG">${Cs(w.guru,"Belum ditugaskan")}</select>`,"full")+fs(mc(w))+mo(w.hari)+we("fM","Masa mula",`<input id="fM" type="time" required value="${w.mula}">`)+we("fT","Masa tamat",`<input id="fT" type="time" required value="${w.tamat}">`)+we("fS","Kelas bermula pada",`<input id="fS" type="date" required value="${ee(w.sejak)}">`)+(p?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),()=>{let _={nama:he("fN"),guru:he("fG"),tahap:he("fP"),hari:[...document.querySelectorAll("#hrForm [name=hari]:checked")].map(Q=>+Q.value),mula:he("fM"),tamat:he("fT"),sejak:he("fS")};if(!_.nama)return"Isi nama kelas.";if(!_.hari.length)return"Pilih sekurang-kurangnya satu hari.";if(zn(_.tamat)<=zn(_.mula))return"Masa tamat mesti selepas masa mula.";let C=Li({..._,id:p},Ue())[0];if(C)return`${T(_.guru)} sudah ada kelas ${C.nama} pada masa ini (${St(C)}). Untuk kelas gabungan, samakan masa mula dan tamat.`;let U=Bo({..._,id:p},Ue());A([Q=>Q.set(oe("hrKelas",p||Bc()),_)],`Kelas ${_.nama} disimpan.`+(U.length?` Kelas gabungan dengan ${U.map(Q=>Q.nama).join(", ")}, bayaran dikira sekali.`:"")),h="",o("jadual")},p?`<button class="del" type="button" data-padam="hrKelas" data-id="${ee(p)}">Padam kelas</button>`:"")},cuti(p){let y=n.hrCuti.get(p)||{dari:J,hingga:J,sebab:"",kelas:[]},w=new Set(y.kelas||[]),_=()=>{for(let Z of document.querySelectorAll("#hrForm [name=kls]"))w[Z.checked?"add":"delete"](Z.value);let C=he("fD"),U=he("fH"),Q=new Set;if(C&&U>=C)for(let Z=C,F=0;Z<=U&&F<7;Z=xi(Z,1),F++)Q.add(Er(Z).getDay());let pe=Ue().filter(Z=>w.has(Z.id)||Z.hari.some(F=>Q.has(F))&&Z.sejak<=U);ke("fK").hidden=he("fS")!=="pilih",ke("fK").innerHTML=`<legend class="lbl">Kelas pada tarikh itu</legend>${pe.map(Z=>`<label class="hcek"><input type="checkbox" name="kls" value="${ee(Z.id)}"${w.has(Z.id)?" checked":""}><span><b>${ee(Z.nama)}</b><br><span class="small">${io.filter(F=>Z.hari.includes(F)).map(F=>Jn[F]).join(", ")}, ${St(Z)} \xB7 ${ee(T(Z.guru))}</span></span></label>`).join("")||'<p class="small">Tiada kelas pada tarikh ini.</p>'}`};Pt(p?"Ubah cuti":"Tanda cuti",we("fD","Dari",`<input id="fD" type="date" required value="${ee(y.dari)}">`)+we("fH","Hingga",`<input id="fH" type="date" required value="${ee(y.hingga)}">`)+we("fX","Sebab",at("fX",y.sebab,'placeholder="Contoh: Cuti umum"'),"full")+we("fS","Kelas yang cuti",`<select id="fS"><option value="">Semua kelas</option><option value="pilih"${w.size?" selected":""}>Pilih kelas tertentu</option></select>`,"full")+'<fieldset class="full hsenk" id="fK" hidden></fieldset><p class="small full" style="margin:0">Kelas yang cuti tidak dibayar dan tidak menjejaskan prestasi guru.</p>',()=>{let C=he("fD"),U=he("fH");if(_(),!C||!U)return"Isi tarikh.";if(U<C)return"Tarikh hingga mesti sama atau selepas tarikh dari.";if(xi(C,366)<U)return"Cuti tidak boleh melebihi setahun.";let Q=he("fS")==="pilih",pe=Q?[...w]:[];if(Q&&!pe.length)return"Pilih sekurang-kurangnya satu kelas.";ge(C);let Z=[...n.hrSesi.values()].filter(F=>F.status&&!F.luar&&F.tarikh>=C&&F.tarikh<=U&&(!pe.length||pe.includes(F.kelas))).length;A([F=>F.set(oe("hrCuti",p||Bc()),{dari:C,hingga:U,sebab:he("fX"),kelas:pe})],"Cuti disimpan."+(Z?` ${Z} sesi yang sudah ditanda kehadirannya tidak berubah.`:"")),J=C,O=C.slice(0,7),ge(O+"-01")},p?`<button class="del" type="button" data-padam="hrCuti" data-id="${ee(p)}">Padam cuti</button>`:""),_(),ke("hrForm").onchange=C=>{C.target.id==="fD"&&he("fH")<he("fD")&&(ke("fH").value=he("fD")),["fD","fH","fS"].includes(C.target.id)&&_()}},luar(){Pt("Sesi luar jadual",'<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>'+we("fN","Nama kelas",'<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">',"full")+we("fG","Guru yang mengajar",`<select id="fG" required>${Cs("","Pilih guru")}</select>`,"full")+fs("rendah")+we("fD","Tarikh",`<input id="fD" type="date" required max="${Je()}" value="${d>Je()?Je():d}">`,"full")+we("fM","Masa mula",'<input id="fM" type="time" required value="20:00">')+we("fT","Masa tamat",'<input id="fT" type="time" required value="21:00">'),()=>{let p=he("fD"),y=he("fM"),w=he("fT"),_=he("fG");if(!he("fN")||!_||!p)return"Lengkapkan semua maklumat.";if(p>Je())return"Pilih hari ini atau tarikh yang sudah lepas.";if(zn(w)<=zn(y))return"Masa tamat mesti selepas masa mula.";ge(p);let C={id:p+"_x"+Bc(),tarikh:p,kelas:"",nama:he("fN"),guru:_,tahap:he("fP"),mula:y,tamat:w,luar:!0,ganti:"",jam:NC(y,w)};A([_r(C,{status:"hadir"})],"Sesi ditambah dan ditanda hadir."),d=p})},bintang(p){Pt("Minta bintang pelajar",'<p class="small full" style="margin:0">Selepas tekan "Mula", hulurkan telefon kepada pelajar seorang demi seorang. Untuk keluar, tekan lama butang di bawah skrin.</p>'+we("fG","Guru yang dinilai",`<select id="fG" required>${Cs(p,"Pilih guru")}</select>`,"full"),()=>{let y=he("fG");if(!y)return"Pilih guru.";v(""),setTimeout(()=>yc(y))}),ke("hrForm").querySelector("[type=submit]").textContent="Mula"},rekodB(p){Pt("Rekod bintang: "+ee(T(p)),`<div class="full">${[...n.hrPrestasi].filter(([,y])=>y.guru===p).sort((y,w)=>Cr(w[1].tarikh,y[1].tarikh)).map(([y,w])=>{let _=w.n.reduce((C,U)=>C+U,0);return`<div class="hganti"><div><b>${ao(w.tarikh)}</b><div class="small">${_} pelajar \xB7 purata ${(w.n.reduce((C,U,Q)=>C+U*(Q+1),0)/_).toFixed(1)}</div></div><div class="hka"><button class="del" type="button" data-padam="hrPrestasi" data-id="${ee(y)}">Padam</button></div></div>`}).join("")}</div>`,null)}};ke("hrDlg").addEventListener("submit",p=>{p.preventDefault();let y=I?.();if(y){ke("hrErr").textContent=y;return}ke("hrDlg").close(),mn()});let Eo=p=>ms(p.slice(0,10)).find(y=>y.id===p),dt=p=>p.split(",").map(Eo).filter(Boolean),Ui=(p,y)=>p.dataset.sure?!0:(p.dataset.sure=1,p.textContent=y,!1);async function Dr(p,y,w){let _=document.createElement("a");_.href=URL.createObjectURL(new Blob([y],{type:w})),_.download=p,document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),6e4),v(p+" dimuat turun.")}function _s(){let p=_=>{let C=String(_??"");return/^[=+\-@\t\r]/.test(C)&&(C="'"+C),'"'+C.replace(/"/g,'""')+'"'},{L:y}=Es(),w=[["Guru","Tarikh","Kelas","Kadar bayaran","Masa","Kelas ganti","Jam","Kadar sejam (RM)","Jumlah (RM)","Catatan"]];for(let _ of y){for(let C of _.S)w.push([T(_.id),C.tarikh,C.nama,lo[C.tahap],C.mula+" - "+C.tamat,C.ajar!==C.guru?"Ya, ganti "+T(C.guru):"",bn(C.kira),C.kadar.toFixed(2),(C.sen/100).toFixed(2),C.gabung?"Gabungan dengan "+C.gabung:""]);w.push([T(_.id),"JUMLAH","","","","",bn(_.jam),"",(_.sen/100).toFixed(2),""])}Dr(`bayaran-guru-${m}.csv`,"\uFEFF"+w.map(_=>_.map(p).join(",")).join(`\r
`),"text/csv;charset=utf-8")}ke("guru").addEventListener("click",p=>{let y=p.target.closest("button");if(!y||y.type==="submit")return;let w=y.dataset;if("tutup"in w){ke("hrDlg").close();return}if(w.borang){wr[w.borang](w.id||"",w.g);return}if(w.papar){ke("hrDlg").open&&ke("hrDlg").close(),v(""),w.papar==="hadir"&&(d=Je()),o(w.papar);return}if(w.cara){N=w.cara,Rt();return}if(w.tkh){J=w.tkh,Rt();return}if("kehadiran"in w){d=J,ge(d),v(""),o("hadir");return}if(w.bln){let _=Er(O+"-01");_.setMonth(_.getMonth()+ +w.bln),O=w.bln==="0"?Je().slice(0,7):oo(_).slice(0,7),ge(O+"-01"),Rt();return}if(w.tapis){l=w.tapis,Rt();return}if(w.hari){d=w.hari==="0"?Je():xi(d,+w.hari),ge(d),v(""),Rt();return}if(w.status){let _=L(w.status);if(_.aktif&&!Ui(y,_.akses?"Pasti? Akses app bacaan juga dihentikan":"Pasti nyahaktifkan?"))return;let C=[],U=!_.aktif;_.lengkap&&C.push(pe=>pe.update(oe("hrGuru",_.id),{aktif:U})),_.akses&&C.push(pe=>pe.set(ki(r,"guru",_.emel),{nama:_.nama,aktif:U}));let Q=Ue().filter(pe=>pe.guru===_.id).length;A(C,U?`${_.nama} kini aktif.`:`${_.nama} kini tidak aktif.`+(Q?` ${Q} kelasnya perlu ditugaskan kepada guru lain.`:""));return}if(w.padam){if(!Ui(y,"Pasti padam?"))return;A([_=>_.delete(oe(w.padam,w.id))],"Rekod dipadam."),ke("hrDlg").open&&ke("hrDlg").close();return}if(w.gabung){let _=w.gabung.split(","),C=_.map(U=>n.hrKelas.get(U)).filter(Boolean);if(C.length!==_.length)return;A(_.map(U=>Q=>Q.update(oe("hrKelas",U),{guru:w.g})),`Digabungkan untuk ${T(w.g)}: ${C.map(U=>U.nama).join(", ")}. Bayaran dikira sekali.`);return}if(w.tanda){let _=dt(w.s),C=_[0],U=An(_.map(pe=>pe.nama));if(!C)return;let Q=C.tanda&&C.status===w.tanda;if(Q&&C.luar){if(!Ui(y,"Padam sesi ini?"))return;A([pe=>pe.delete(oe("hrSesi",C.id))],"Sesi luar jadual dipadam.");return}if(!C.guru&&(w.tanda==="hadir"||w.tanda==="lewat")){v("Kelas ini belum ada guru. Tugaskan guru dahulu.");return}A(_.map(pe=>_r(pe,{status:Q?"":w.tanda})),Q?`Tanda untuk ${U} dibuang.`:`${U}: ${vB[w.tanda]}.`);return}if(y.id==="hSemua"){let _=ms(d).filter(C=>!C.status&&L(C.guru)?.aktif);_.length&&A(_.map(C=>_r(C,{status:"hadir"})),`${Qn(_).length} sesi ditanda hadir.`);return}if(y.id==="hBaki"){let _=Es(c==="utama"?Je().slice(0,7):m).pertama;_&&(d=_,o("hadir"));return}if(y.id==="hCsv"){_s();return}if(w.butir){let _=Es().L.find(C=>C.id===w.butir);_&&Pt(`${ee(T(_.id))}, ${Vi(m)}`,`<div class="full">${_.S.map(C=>`<div class="hganti"><div><b>${ee(C.nama)}</b><div class="small">${ao(C.tarikh)}, ${St(C)}${C.ajar!==C.guru?" \xB7 ganti "+ee(T(C.guru)):""}</div></div><div class="hka">${C.gabung?'<div class="small">Gabungan,<br>dikira sekali</div>':`<b>${pn(C.sen)}</b><div class="small">${bn(C.jam)} jam \xD7 ${pn(Math.round(C.kadar*100))}</div>`}</div></div>`).join("")}<div class="hganti"><b>Jumlah (${bn(_.jam)} jam)</b><b>${pn(_.sen)}</b></div></div>`,null)}}),ke("guru").addEventListener("change",p=>{let y=p.target,w=y.dataset;if(y.id==="hjG")h=y.value,Rt();else if(y.id==="hbB")m=y.value,ge(m+"-01"),Rt();else if(y.id==="hhT")y.value&&(d=y.value,ge(d),v(""),Rt());else if(w.ganti){let _=dt(w.ganti),C=An(_.map(U=>U.nama));_.length&&A(_.map(U=>_r(U,{ganti:y.value})),y.value?`${T(y.value)} menggantikan ${C} pada ${fc(_[0].tarikh)}.`:`Guru ganti untuk ${C} dibuang.`)}else if(w.jam){let _=Eo(w.jam),C=parseFloat(y.value);if(!_||!(C>=0&&C<=24)){v("Jam mesti antara 0 hingga 24."),Rt();return}A([_r(_,{jam:Math.round(C*100)/100})],`Jam dibayar untuk ${_.nama} disimpan.`)}});let NB=()=>{R(),Rt()};return addEventListener("hashchange",()=>{let p=a();p!==c&&(c=p,v(""),ke("hrDlg").close(),Rt(),scrollTo(0,0))}),document.addEventListener("visibilitychange",()=>{document.hidden||mn()}),addEventListener("online",mn),addEventListener("offline",mn),{tengok:NB,lukis:mn,pend:()=>Object.values(s).some(p=>p.pend),henti(){Object.values(i).forEach(p=>p());for(let p in i)delete i[p]}}}var TP={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},MT=fd(TP,"pengurusan-guru"),xC=Wd(MT),pc=yC(MT,{localCache:bT({tabManager:vT()})}),zt=r=>document.getElementById(r),VT=document.documentElement,OC="pengurusanGuru_akaun",SB={get(){try{return localStorage.getItem(OC)}catch{return null}},set(r){try{r?localStorage.setItem(OC,r):localStorage.removeItem(OC)}catch{}}},uo="",LT=[],gc=null,co=null;function AB(r,{login:e=!1,out:t=!1,again:n=!1}={}){VT.removeAttribute("data-masuk"),zt("gTxt").textContent=r,zt("gIn").hidden=!e,zt("gOut").hidden=!t,zt("gAgain").hidden=!n}var bP={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};zt("gIn").onclick=async()=>{zt("gErr").textContent="";try{{let r=new ks;r.setCustomParameters({prompt:"select_account"}),await zd(xC,r)}}catch(r){zt("gErr").textContent=bP[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};zt("gAgain").onclick=()=>location.reload();async function vP(){if(co?.pend()&&!zt("outBtn").dataset.sure){zt("outBtn").dataset.sure=1,zt("hrMsg").textContent='Ada data yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan "Log keluar" sekali lagi untuk membuang data itu.';return}gc?.(),co?.henti(),SB.set(null),await $d(xC);try{await DC(pc),await wC(pc)}catch{}location.reload()}zt("gOut").onclick=zt("outBtn").onclick=vP;function AP(){gc?.(),gc=null,co?.henti(),SB.set(null),AB(uo+" tiada akses. App ini hanya untuk akaun utama pusat.",{out:!0,again:!0})}function FT(){gc||(VT.setAttribute("data-masuk",""),zt("akaun").textContent=uo,SB.set(uo),co??=xT({db:pc,me:uo,akses:()=>LT}),gc=bB(ac(pc,"guru"),r=>{LT=r.docs.map(e=>({emel:e.id,...e.data()})),co.lukis()},()=>{}),co.tengok())}qd(xC,async r=>{if(!r){AB("Log masuk dengan akaun utama pusat.",{login:!0});return}uo=(r.email||"").toLowerCase();let e=SB.get()===uo;e?FT():AB("Menyemak akses\u2026",{out:!0});try{if((await AT(ki(pc,"sistem","utama"))).metadata.fromCache)throw{code:"unavailable"};FT()}catch(t){t.code==="permission-denied"?AP():e||AB('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});})();
