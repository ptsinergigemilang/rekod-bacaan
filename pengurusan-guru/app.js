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
 */var _E=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},rb=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},yE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|o>>4,g=(o&15)<<2|l>>6,w=l&63;c||(w=64,a||(g=64)),n.push(t[h],t[d],t[g],t[w])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(_E(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):rb(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new qB;let g=i<<2|o>>4;if(n.push(g),l!==64){let w=o<<4&240|l>>2;if(n.push(w),d!==64){let p=l<<6&192|d;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},qB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},sb=function(r){let e=_E(r);return yE.encodeByteArray(e,!0)},KB=function(r){return sb(r).replace(/\./g,"")},Rc=function(r){try{return yE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function JB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var ib=()=>JB().__FIREBASE_DEFAULTS__,ab=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},ob=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ub=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,CE=new Set;function HB(r){CE.has(r)||(CE.add(r),console.warn(`[@firebase/util] ${r}`))}function cb(r){if(typeof r!="string")return!1;let e=ub.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function lb(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(HB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!ob.test(t))HB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];cb(s)||(HB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var hb=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Rc(r[1]);return e?lb(JSON.parse(e)):void 0},Pc=()=>{try{return mE()||ib()||ab()||hb()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},wE=r=>Pc()?.emulatorHosts?.[r];var zB=()=>Pc()?.config,WB=r=>Pc()?.[`_${r}`];/**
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
 */var ji=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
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
 */function Ye(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function IE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ye())}function DE(){let r=Pc()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function TE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function bE(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function AE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function vE(){let r=Ye();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function QB(){return!DE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function YB(){return!DE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Nc(){try{return typeof indexedDB=="object"}catch{return!1}}function SE(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var Bb="FirebaseError",jt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Bb,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Qn.prototype.create)}},Qn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?db(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new jt(s,o,n)}};function db(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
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
 */function RE(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function Cn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(EE(i)&&EE(a)){if(!Cn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function EE(r){return r!==null&&typeof r=="object"}/**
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
 */function qi(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function $i(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Ki(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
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
 */function PE(r,e){let t=new $B(r,e);return t.subscribe.bind(t)}var $B=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");fb(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=jB),s.error===void 0&&(s.error=jB),s.complete===void 0&&(s.complete=jB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function fb(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function jB(){}/**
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
 */function vs(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function kc(r){return(await fetch(r,{credentials:"include"})).ok}/**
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
 */var rn=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Ss="[DEFAULT]";/**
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
 */var XB=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new ji;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(gb(e))try{this.getOrInitializeService({instanceIdentifier:Ss})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Ss){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ss){return this.instances.has(e)}getOptions(e=Ss){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:pb(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Ss){return this.component?this.component.multipleInstances?e:Ss:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function pb(r){return r===Ss?void 0:r}function gb(r){return r.instantiationMode==="EAGER"}/**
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
 */var Oc=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new XB(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var mb=[],Ae;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Ae||(Ae={}));var Cb={debug:Ae.DEBUG,verbose:Ae.VERBOSE,info:Ae.INFO,warn:Ae.WARN,error:Ae.ERROR,silent:Ae.SILENT},Eb=Ae.INFO,_b={[Ae.DEBUG]:"log",[Ae.VERBOSE]:"log",[Ae.INFO]:"info",[Ae.WARN]:"warn",[Ae.ERROR]:"error"},yb=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=_b[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Ar=class{constructor(e){this.name=e,this._logLevel=Eb,this._logHandler=yb,this._userLogHandler=null,mb.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Cb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ae.DEBUG,...e),this._logHandler(this,Ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ae.VERBOSE,...e),this._logHandler(this,Ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ae.INFO,...e),this._logHandler(this,Ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ae.WARN,...e),this._logHandler(this,Ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ae.ERROR,...e),this._logHandler(this,Ae.ERROR,...e)}};var wb=(r,e)=>e.some(t=>r instanceof t),OE,xE;function Ib(){return OE||(OE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Db(){return xE||(xE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var LE=new WeakMap,ed=new WeakMap,FE=new WeakMap,ZB=new WeakMap,nd=new WeakMap;function Tb(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Pn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&LE.set(t,r)}).catch(()=>{}),nd.set(e,r),e}function bb(r){if(ed.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});ed.set(r,e)}var td={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return ed.get(r);if(e==="objectStoreNames")return r.objectStoreNames||FE.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Pn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function ME(r){td=r(td)}function Ab(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(xc(this),e,...t);return FE.set(n,e.sort?e.sort():[e]),Pn(n)}:Db().includes(r)?function(...e){return r.apply(xc(this),e),Pn(LE.get(this))}:function(...e){return Pn(r.apply(xc(this),e))}}function vb(r){return typeof r=="function"?Ab(r):(r instanceof IDBTransaction&&bb(r),wb(r,Ib())?new Proxy(r,td):r)}function Pn(r){if(r instanceof IDBRequest)return Tb(r);if(ZB.has(r))return ZB.get(r);let e=vb(r);return e!==r&&(ZB.set(r,e),nd.set(e,r)),e}var xc=r=>nd.get(r);function GE(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=Pn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(Pn(a.result),c.oldVersion,c.newVersion,Pn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var Sb=["get","getKey","getAll","getAllKeys","count"],Rb=["put","add","delete","clear"],rd=new Map;function VE(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(rd.get(e))return rd.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=Rb.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Sb.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return rd.set(e,i),i}ME(r=>({...r,get:(e,t,n)=>VE(e,t)||r.get(e,t,n),has:(e,t)=>!!VE(e,t)||r.has(e,t)}));/**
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
 */var id=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Pb(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function Pb(r){return r.getComponent()?.type==="VERSION"}var ad="@firebase/app",UE="0.16.8";/**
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
 */var Nn=new Ar("@firebase/app"),Nb="@firebase/app-compat",kb="@firebase/analytics-compat",Ob="@firebase/analytics",xb="@firebase/app-check-compat",Lb="@firebase/app-check",Fb="@firebase/auth",Mb="@firebase/auth-compat",Vb="@firebase/crashlytics",Gb="@firebase/database",Ub="@firebase/data-connect",Hb="@firebase/database-compat",jb="@firebase/functions",qb="@firebase/functions-compat",$b="@firebase/installations",Kb="@firebase/installations-compat",Jb="@firebase/messaging",zb="@firebase/messaging-compat",Wb="@firebase/performance",Qb="@firebase/performance-compat",Yb="@firebase/remote-config",Xb="@firebase/remote-config-compat",Zb="@firebase/storage",e0="@firebase/storage-compat",t0="@firebase/firestore",n0="@firebase/ai",r0="@firebase/firestore-compat",s0="firebase",i0="13.5.0";/**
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
 */var Fc="[DEFAULT]",a0={[ad]:"fire-core",[Nb]:"fire-core-compat",[Ob]:"fire-analytics",[kb]:"fire-analytics-compat",[Lb]:"fire-app-check",[xb]:"fire-app-check-compat",[Fb]:"fire-auth",[Mb]:"fire-auth-compat",[Vb]:"fire-cls",[Gb]:"fire-rtdb",[Ub]:"fire-data-connect",[Hb]:"fire-rtdb-compat",[jb]:"fire-fn",[qb]:"fire-fn-compat",[$b]:"fire-iid",[Kb]:"fire-iid-compat",[Jb]:"fire-fcm",[zb]:"fire-fcm-compat",[Wb]:"fire-perf",[Qb]:"fire-perf-compat",[Yb]:"fire-rc",[Xb]:"fire-rc-compat",[Zb]:"fire-gcs",[e0]:"fire-gcs-compat",[t0]:"fire-fst",[r0]:"fire-fst-compat",[n0]:"fire-vertex","fire-js":"fire-js",[s0]:"fire-js-all"};/**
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
 */var Mc=new Map,o0=new Map,od=new Map;function HE(r,e){try{r.container.addComponent(e)}catch(t){Nn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function vr(r){let e=r.name;if(od.has(e))return Nn.debug(`There were multiple attempts to register component ${e}.`),!1;od.set(e,r);for(let t of Mc.values())HE(t,r);for(let t of o0.values())HE(t,r);return!0}function Ji(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function KE(r,e,t=Fc){Ji(r,e).clearInstance(t)}function Qt(r){return r==null?!1:r.settings!==void 0}/**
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
 */var u0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Yn=new Qn("app","Firebase",u0);/**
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
 */var ud=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new rn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Yn.create("app-deleted",{appName:this._name})}};/**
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
 */var Sr=i0;function Bd(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Fc,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Yn.create("bad-app-name",{appName:String(s)});if(t||(t=zB()),!t)throw Yn.create("no-options");let i=Mc.get(s);if(i)if(Cn(t,i.options)){if(Cn(n,i.config))return i;throw Yn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Yn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new Oc(s);for(let c of od.values())a.addComponent(c);let o=new ud(t,n,a);return Mc.set(s,o),o}function dd(r=Fc){let e=Mc.get(r);if(!e&&r===Fc&&zB())return Bd();if(!e)throw Yn.create("no-app",{appName:r});return e}function En(r,e,t){let n=a0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Nn.warn(a.join(" "));return}vr(new rn(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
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
 */var c0="firebase-heartbeat-database",l0=1,Ro="firebase-heartbeat-store",sd=null;function JE(){return sd||(sd=GE(c0,l0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Ro)}catch(t){console.warn(t)}}}}).catch(r=>{throw Yn.create("idb-open",{originalErrorMessage:r.message})})),sd}async function h0(r){try{let t=(await JE()).transaction(Ro),n=await t.objectStore(Ro).get(zE(r));return await t.done,n}catch(e){if(e instanceof jt)Nn.warn(e.message);else{let t=Yn.create("idb-get",{originalErrorMessage:e?.message});Nn.warn(t.message)}}}async function jE(r,e){try{let n=(await JE()).transaction(Ro,"readwrite");await n.objectStore(Ro).put(e,zE(r)),await n.done}catch(t){if(t instanceof jt)Nn.warn(t.message);else{let n=Yn.create("idb-set",{originalErrorMessage:t?.message});Nn.warn(n.message)}}}function zE(r){return`${r.name}!${r.options.appId}`}/**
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
 */var B0=1024,d0=30,cd=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ld(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=qE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>d0){let s=p0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Nn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=qE(),{heartbeatsToSend:t,unsentEntries:n}=f0(this._heartbeatsCache.heartbeats),s=KB(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return Nn.warn(e),""}}};function qE(){return new Date().toISOString().substring(0,10)}function f0(r,e=B0){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),$E(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),$E(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var ld=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Nc()?SE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await h0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return jE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return jE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function $E(r){return KB(JSON.stringify({version:2,heartbeats:r})).length}function p0(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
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
 */function g0(r){vr(new rn("platform-logger",e=>new id(e),"PRIVATE")),vr(new rn("heartbeat",e=>new cd(e),"PRIVATE")),En(ad,UE,r),En(ad,UE,"esm2020"),En("fire-js","")}/**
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
 */var hd="firebase-js-sdk-policy",m0=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Lc,WE=!1;function QE(r){if(!m0.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function C0(){if(Lc===void 0){Lc=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Lc=r.createPolicy(hd,{createScriptURL:QE})}catch{WE=!0}}return Lc}function YE(r,e){QE(e);let t=C0();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw WE&&Nn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${hd}" Trusted Types policy. To fix this, add "${hd}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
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
 */En(E0,_0,"app");/**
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
 */function C_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var E_=C_,__=new Qn("auth","Firebase",C_());/**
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
 */var $c=new Ar("@firebase/auth");function ko(r,...e){$c.logLevel<=Ae.WARN&&$c.warn(`Auth (${Sr}): ${r}`,...e)}function Gc(r,...e){$c.logLevel<=Ae.ERROR&&$c.error(`Auth (${Sr}): ${r}`,...e)}/**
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
 */function _n(r,...e){throw Fd(r,...e)}function sn(r,...e){return Fd(r,...e)}function Vo(r,e,t){let n={...E_(),[e]:t};return new Qn("auth","Firebase",n).create(e,{appName:r.name})}function Rs(r){return Vo(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function y0(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&_n(r,"argument-error"),Vo(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Fd(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return __.create(r,...e)}function Be(r,e,...t){if(!r)throw Fd(e,...t)}function kn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Gc(e),new Error(e)}function Ps(r,e){r||kn(e)}/**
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
 */function _d(){return typeof self<"u"&&self.location?.href||""}function w0(){return XE()==="http:"||XE()==="https:"}function XE(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function I0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(w0()||bE()||"connection"in navigator)?navigator.onLine:!0}function D0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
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
 */var Ns=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ps(t>e,"Short delay should be less than long delay!"),this.isMobile=IE()||AE()}get(){return I0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function Md(r,e){Ps(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */var Kc=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;kn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;kn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;kn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var b0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],A0=new Ns(3e4,6e4),y_=new WeakMap;function v0(r){return r instanceof jt?y_.get(r):void 0}function Bt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function St(r,e,t,n,s={}){return w_(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=qi({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return TE()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&vs(r.emulatorConfig.host)&&(l.credentials="include"),Kc.fetch()(await I_(r,r.config.apiHost,t,o),l)})}async function w_(r,e,t){r._canInitEmulator=!1;let n={...T0,...e};try{let s=new yd(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw No(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=No(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=No(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=No(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?Vo(r,d,l):sn(r,d)}throw i.ok||y_.set(h,i.status),h}}catch(s){if(s instanceof jt)throw s;_n(r,"network-request-failed",{message:String(s)})}}async function Ms(r,e,t,n,s={}){let i=await St(r,e,t,n,s);return"mfaPendingCredential"in i&&_n(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function I_(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?Md(r.config,s):`${r.config.apiScheme}://${s}`;return b0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function S0(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var yd=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(sn(this.auth,"network-request-failed")),A0.get())})}};function No(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=sn(r,e,n);return s.customData._tokenResponse=t,s}/**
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
 */function ZE(r){return r!==void 0&&r.enterprise!==void 0}var Jc=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return S0(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function D_(r,e){return St(r,"GET","/v2/recaptchaConfig",Bt(r,e))}/**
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
 */async function R0(r,e){return St(r,"POST","/v1/accounts:delete",e)}async function zc(r,e){return St(r,"POST","/v1/accounts:lookup",e)}/**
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
 */async function T_(r,e=!1){let t=ze(r),n=await t.getIdToken(e),s=Vd(n);Be(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:Oo(fd(s.auth_time)),issuedAtTime:Oo(fd(s.iat)),expirationTime:Oo(fd(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function fd(r){return Number(r)*1e3}function Vd(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Gc("JWT malformed, contained fewer than 3 sections"),null;try{let s=Rc(t);return s?JSON.parse(s):(Gc("Failed to decode base64 JWT payload"),null)}catch(s){return Gc("Caught error parsing JWT payload as JSON",s?.toString()),null}}function e_(r){let e=Vd(r);return Be(e,"internal-error"),Be(typeof e.exp<"u","internal-error"),Be(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Go(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Gd(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Gd(r){return r instanceof jt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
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
 */var wd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Gd(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=v0(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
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
 */async function Wc(r){let e=r.auth,t=await r.getIdToken(),n=await Go(r,zc(e,{idToken:t}));Be(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?A_(s.providerUserInfo):[],a=P0(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Uo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function b_(r){let e=ze(r);await Wc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function P0(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function A_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function N0(r,e){let t=await w_(r,{},async()=>{let n=qi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await I_(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&vs(r.emulatorConfig.host)&&(c.credentials="include"),Kc.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function k0(r,e){return St(r,"POST","/v2/accounts:revokeToken",Bt(r,e))}/**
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
 */var xo=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){Be(e.idToken,"internal-error"),Be(typeof e.idToken<"u","internal-error"),Be(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):e_(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Be(e.length!==0,"internal-error");let t=e_(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Be(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await N0(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(Be(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(Be(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(Be(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return kn("not implemented")}};/**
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
 */function Rr(r,e){Be(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Xn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new wd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Uo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Go(this,this.stsTokenManager.getToken(this.auth,e));if(Be(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){ko(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return T_(this,e)}reload(){return b_(this)}_assign(e){this!==e&&(Be(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){Be(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Wc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Qt(this.auth.app))return Promise.reject(Rs(this.auth));let e=await this.getIdToken();return await Go(this,R0(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:g,isAnonymous:w,providerData:p,stsTokenManager:N}=t;Be(d&&N,e,"internal-error");let x=xo.fromJSON(this.name,N);Be(typeof d=="string",e,"internal-error"),Rr(n,e.name),Rr(s,e.name),Be(typeof g=="boolean",e,"internal-error"),Be(typeof w=="boolean",e,"internal-error"),Rr(i,e.name),Rr(a,e.name),Rr(o,e.name),Rr(c,e.name),Rr(l,e.name),Rr(h,e.name);let z=new r({uid:d,auth:e,email:s,emailVerified:g,displayName:n,isAnonymous:w,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:x,createdAt:l,lastLoginAt:h});return p&&Array.isArray(p)&&(z.providerData=p.map(te=>({...te}))),c&&(z._redirectEventId=c),z}static async _fromIdTokenResponse(e,t,n=!1){let s=new xo;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await Wc(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];Be(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?A_(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new xo;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Uo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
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
 */var t_=new Map;function Zn(r){Ps(r instanceof Function,"Expected a class definition");let e=t_.get(r);return e?(Ps(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,t_.set(r,e),e)}/**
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
 */var Qc=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Qc.type="NONE";var Id=Qc;/**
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
 */function Uc(r,e,t){return`firebase:${r}:${e}:${t}`}var Lo=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Uc(this.userKey,i.apiKey,a),this.fullPersistenceKey=Uc("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Xn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await zc(this.auth,{idToken:e}).catch(()=>{});return t?Xn._fromGetAccountInfoResponse(this.auth,t,e):null}return Xn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Zn(Id),e,n);let s=Uc(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let p of t){let N=null;try{N=await p._get(s)}catch{o.add(p);continue}if(N)try{let x;if(typeof N=="string"){let z=await zc(e,{idToken:N}).catch(()=>{});if(!z)break;x=await Xn._fromGetAccountInfoResponse(e,z,N)}else x=Xn._fromJSON(e,N);i=x,a=p;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:N,timedOut:x}=await p._probeAvailability();if(N)return p;x&&(o.add(p),c.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),h=l[0]||Zn(Id),d=null;a&&i&&(a!==h&&(d=i),h=a);let g=c.has(h)?i:null,w=l.filter(p=>p._shouldAllowMigration);return!h._shouldAllowMigration||!w.length&&!c.has(h)?new r(h,e,n,g):(c.has(h)||(h=w[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==h&&!o.has(p))try{await p._remove(s)}catch{}})),new r(h,e,n,g))}};/**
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
 */function n_(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(P_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(v_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(k_(e))return"Blackberry";if(O_(e))return"Webos";if(S_(e))return"Safari";if((e.includes("chrome/")||R_(e))&&!e.includes("edge/"))return"Chrome";if(N_(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function v_(r=Ye()){return/firefox\//i.test(r)}function S_(r=Ye()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function R_(r=Ye()){return/crios\//i.test(r)}function P_(r=Ye()){return/iemobile/i.test(r)}function N_(r=Ye()){return/android/i.test(r)}function k_(r=Ye()){return/blackberry/i.test(r)}function O_(r=Ye()){return/webos/i.test(r)}function Ud(r=Ye()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function O0(r=Ye()){return Ud(r)&&!!window.navigator?.standalone}function x0(){return vE()&&document.documentMode===10}function x_(r=Ye()){return Ud(r)||N_(r)||O_(r)||k_(r)||/windows phone/i.test(r)||P_(r)}/**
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
 */function L_(r,e=[]){let t;switch(r){case"Browser":t=n_(Ye());break;case"Worker":t=`${n_(Ye())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Sr}/${n}`}/**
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
 */var Dd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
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
 */async function L0(r,e={}){return St(r,"GET","/v2/passwordPolicy",Bt(r,e))}/**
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
 */var F0=6,Td=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??F0,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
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
 */var bd=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Yc(this),this.idTokenSubscription=new Yc(this),this.beforeStateQueue=new Dd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=__,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Zn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Lo.create(this,e)}catch(n){ko(`Failed to initialize persistence: ${n}`),this.persistenceManager=await Lo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){ko(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&Be(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await zc(this,{idToken:e}),n=await Xn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Qt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return Be(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Wc(e)}catch(i){if(Gd(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=D0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Qt(this.app))return Promise.reject(Rs(this));let t=e?ze(e):null;return t&&Be(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Be(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Qt(this.app)?Promise.reject(Rs(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Qt(this.app)?Promise.reject(Rs(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Zn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await L0(this),t=new Td(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Qn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await k0(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Zn(e)||this._popupRedirectResolver;Be(t,this,"argument-error"),this.redirectPersistenceManager=await Lo.create(this,[Zn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=Vo(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&Be(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(Be(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=Vo(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Be(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=L_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Qt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ko(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Vs(r){return ze(r)}var Yc=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=PE(t=>this.observer=t)}get next(){return Be(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var fl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function M0(r){fl=r}function F_(r){return fl.loadJS(r)}function V0(){return fl.recaptchaEnterpriseScript}function G0(){return fl.gapiScript}function M_(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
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
 */var Ad=class{constructor(){this.enterprise=new vd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},vd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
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
 */var U0="recaptcha-enterprise",Fo="NO_RECAPTCHA",r_="onFirebaseAuthREInstanceReady",Ho=class r{constructor(e){this.type=U0,this.auth=Vs(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{D_(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Jc(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;ZE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Fo)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ad().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&ZE(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=V0();c.length!==0&&(c+=o+`&onload=${r_}`),r.scriptInjectionDeferred=new ji,window[r_]=()=>{r.scriptInjectionDeferred?.resolve()},F_(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Ho.scriptInjectionDeferred=null;async function Po(r,e,t,n=!1,s=!1){let i=new Ho(r),a;if(s)a=Fo;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Mo(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Po(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Po(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Po(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Po(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Po(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function H0(r){let e=Vs(r),t=await D_(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Jc(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Ho(e).verify().catch(()=>{})}/**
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
 */function V_(r,e){let t=Ji(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Cn(i,e??{}))return s;_n(s,"already-initialized")}return t.initialize({options:e})}function j0(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Zn);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function G_(r,e,t){let n=Vs(r);Be(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=U_(e),{host:a,port:o}=q0(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},h=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){Be(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),Be(Cn(l,n.config.emulator)&&Cn(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,vs(a)?kc(`${i}//${a}${c}`):s||$0()}function U_(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function q0(r){let e=U_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:s_(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:s_(a)}}}function s_(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function $0(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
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
 */var ks=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return kn("not implemented")}_getIdTokenResponse(e){return kn("not implemented")}_linkToIdToken(e,t){return kn("not implemented")}_getReauthenticationResolver(e){return kn("not implemented")}};/**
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
 */async function K0(r,e){return St(r,"POST","/v1/accounts:signUp",e)}/**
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
 */async function J0(r,e){return Ms(r,"POST","/v1/accounts:signInWithPassword",Bt(r,e))}/**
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
 */async function z0(r,e){return Ms(r,"POST","/v1/accounts:signInWithEmailLink",Bt(r,e))}async function W0(r,e){return Ms(r,"POST","/v1/accounts:signInWithEmailLink",Bt(r,e))}/**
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
 */var jo=class r extends ks{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mo(e,t,"signInWithPassword",J0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return z0(e,{email:this._email,oobCode:this._password});default:_n(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mo(e,n,"signUpPassword",K0,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return W0(e,{idToken:t,email:this._email,oobCode:this._password});default:_n(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function zi(r,e){return Ms(r,"POST","/v1/accounts:signInWithIdp",Bt(r,e))}/**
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
 */var Q0="http://localhost",Os=class r extends ks{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):_n("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return zi(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,zi(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,zi(e,t)}buildRequest(){let e={requestUri:Q0,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=qi(t)}return e}};/**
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
 */async function i_(r,e){return St(r,"POST","/v1/accounts:sendVerificationCode",Bt(r,e))}async function Y0(r,e){return Ms(r,"POST","/v1/accounts:signInWithPhoneNumber",Bt(r,e))}async function X0(r,e){let t=await Ms(r,"POST","/v1/accounts:signInWithPhoneNumber",Bt(r,e));if(t.temporaryProof)throw No(r,"account-exists-with-different-credential",t);return t}var Z0={USER_NOT_FOUND:"user-not-found"};async function eA(r,e){let t={...e,operation:"REAUTH"};return Ms(r,"POST","/v1/accounts:signInWithPhoneNumber",Bt(r,t),Z0)}/**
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
 */var qo=class r extends ks{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Y0(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return X0(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return eA(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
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
 */function tA(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function nA(r){let e=$i(Ki(r)).link,t=e?$i(Ki(e)).deep_link_id:null,n=$i(Ki(r)).deep_link_id;return(n?$i(Ki(n)).link:null)||n||t||e||r}var Xc=class r{constructor(e){let t=$i(Ki(e)),n=t.apiKey??null,s=t.oobCode??null,i=tA(t.mode??null);Be(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=nA(e);try{return new r(t)}catch{return null}}};/**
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
 */var Qi=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return jo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=Xc.parseLink(t);return Be(n,"argument-error"),jo._fromEmailAndCode(e,n.code,n.tenantId)}};Qi.PROVIDER_ID="password";Qi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Qi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var xs=class extends $o{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var Ko=class r extends xs{constructor(){super("facebook.com")}static credential(e){return Os._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ko.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ko.PROVIDER_ID="facebook.com";/**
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
 */var Ls=class r extends xs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Os._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Ls.GOOGLE_SIGN_IN_METHOD="google.com";Ls.PROVIDER_ID="google.com";/**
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
 */var Jo=class r extends xs{constructor(){super("github.com")}static credential(e){return Os._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Jo.GITHUB_SIGN_IN_METHOD="github.com";Jo.PROVIDER_ID="github.com";/**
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
 */var zo=class r extends xs{constructor(){super("twitter.com")}static credential(e,t){return Os._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};zo.TWITTER_SIGN_IN_METHOD="twitter.com";zo.PROVIDER_ID="twitter.com";/**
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
 */var Wo=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await Xn._fromIdTokenResponse(e,n,s),a=a_(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=a_(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function a_(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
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
 */var Sd=class r extends jt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function H_(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Sd._fromErrorAndOperation(r,i,e,n):i})}/**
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
 */async function rA(r,e,t=!1){let n=await Go(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Wo._forOperation(r,"link",n)}/**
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
 */async function sA(r,e,t=!1){let{auth:n}=r;if(Qt(n.app))return Promise.reject(Rs(n));let s="reauthenticate";try{let i=await Go(r,H_(n,s,e,r),t);Be(i.idToken,n,"internal-error");let a=Vd(i.idToken);Be(a,n,"internal-error");let{sub:o}=a;return Be(r.uid===o,n,"user-mismatch"),Wo._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&_n(n,"user-mismatch"),i}}/**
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
 */async function iA(r,e,t=!1){if(Qt(r.app))return Promise.reject(Rs(r));let n="signIn",s=await H_(r,n,e),i=await Wo._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}/**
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
 */function j_(r,e,t,n){return ze(r).onIdTokenChanged(e,t,n)}function q_(r,e,t){return ze(r).beforeAuthStateChanged(e,t)}function Hd(r,e,t,n){return ze(r).onAuthStateChanged(e,t,n)}function jd(r){return ze(r).signOut()}/**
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
 */function o_(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:start",Bt(r,e))}function aA(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:finalize",Bt(r,e))}function oA(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:start",Bt(r,e))}function uA(r,e){return St(r,"POST","/v2/accounts/mfaEnrollment:finalize",Bt(r,e))}var Zc="__sak";/**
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
 */var el=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Zc,"1"),this.storage.removeItem(Zc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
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
 */var cA=1e3,lA=10,tl=class extends el{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=x_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);x0()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,lA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},cA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};tl.type="LOCAL";var $_=tl;/**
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
 */var hA=1e3;function pd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function gd(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var Rd=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=gd(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:pd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=gd(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=gd(e);if(window.cookieStore){let o=(l=>{let h=l.changed.find(g=>g.name===n);h&&t(h.value),l.deleted.find(g=>g.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=pd(n),i=setInterval(()=>{let o=pd(n);o!==s&&(t(o),s=o)},hA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};Rd.type="COOKIE";/**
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
 */var nl=class extends el{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};nl.type="SESSION";var qd=nl;/**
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
 */function BA(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var rl=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await BA(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};rl.receivers=[];/**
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
 */function $d(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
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
 */var Pd=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=$d("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let g=d;if(g.data.eventId===l)switch(g.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(g.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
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
 */function On(){return window}function dA(r){On().location.href=r}/**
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
 */function K_(){return typeof On().WorkerGlobalScope<"u"&&typeof On().importScripts=="function"}async function fA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function pA(){return navigator?.serviceWorker?.controller||null}function gA(){return K_()?self:null}/**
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
 */var J_="firebaseLocalStorageDb",mA=1,Yi="firebaseLocalStorage",sl="fbase_key",u_="firebase:auth:idb",CA=800,EA=3,c_=800,Xo=2500,Wi="DB_TIMEOUT",Fs=class{constructor(e){this.request=e}toPromise(e=Xo){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Wi))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function pl(r,e){return r.transaction([Yi],e?"readwrite":"readonly").objectStore(Yi)}function _A(){let r=indexedDB.deleteDatabase(J_);return new Fs(r).toPromise()}function z_(){let r=indexedDB.open(J_,mA);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(Wi)))},Xo);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(Yi,{keyPath:sl})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(Yi))n=!0,e(i);else{i.close();try{await _A();let a=await z_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function yA(r,e,t,n=Xo){let s=pl(r,!0).put({[sl]:e,value:t});return new Fs(s).toPromise(n)}async function wA(r,e){let t=pl(r,!1).get(e),n=await new Fs(t).toPromise();return n===void 0?null:n.value}function IA(r,e,t=Xo){let n=pl(r,!0).delete(e);return new Fs(n).toPromise(t)}function DA(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function l_(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function md(r,e,t,n=Xo){let s=r.transaction([Yi],"readwrite"),i=s.objectStore(Yi);return new Promise((a,o)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(Wi))}},n),g=p=>{c||(c=!0,clearTimeout(d),a(p))},w=p=>{c||(c=!0,clearTimeout(d),o(p))};try{s.addEventListener("complete",()=>{l&&g(h)}),s.addEventListener("error",()=>w(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>w(DA(s)));let p=i.get(e);p.addEventListener("error",()=>w(p.error)),p.addEventListener("success",()=>{if(!c)try{let N=p.result,x=N?.value??null,{request:z,changed:te}=t(i,N);if(!z){h={changed:!1,skipped:!0,existingValue:x},l=!0;return}h={changed:te,skipped:!1,existingValue:x},z.addEventListener("error",()=>w(z.error)),z.addEventListener("success",()=>{l=!0})}catch(N){try{s.abort()}catch{}w(N)}})}catch(p){w(p)}})}var il=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=z_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===Wi||!t()||n++>EA)throw a}}}async initializeServiceWorkerMessaging(){return K_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=rl._getInstance(gA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await fA(),!this.activeServiceWorker)return;this.sender=new Pd(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||pA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await yA(e,Zc,"1",c_),await IA(e,Zc,c_)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Wi}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>md(i,e,(a,o)=>({changed:l_(o,t),request:a.put({[sl]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>md(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:l_(c,t),request:o.put({[sl]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>wA(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Wi&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>md(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=pl(i,!1).getAll();return new Fs(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&ko(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(u_);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(u_);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},CA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};il.type="LOCAL";var W_=il;/**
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
 */function h_(r,e){return St(r,"POST","/v2/accounts/mfaSignIn:start",Bt(r,e))}function TA(r,e){return St(r,"POST","/v2/accounts/mfaSignIn:finalize",Bt(r,e))}function bA(r,e){return St(r,"POST","/v2/accounts/mfaSignIn:finalize",Bt(r,e))}/**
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
 */var rN=M_("rcb"),sN=new Ns(3e4,6e4);/**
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
 */var Hc="recaptcha";/**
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
 */async function AA(r,e,t){if(!r._getRecaptchaConfig())try{await H0(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){Be(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Mo(r,i,"mfaSmsEnrollment",async(l,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===Fo){Be(t?.type===Hc,l,"argument-error");let d=await Cd(l,h,t);return o_(l,d)}return o_(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{Be(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;Be(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Mo(r,a,"mfaSmsSignIn",async(h,d)=>{if(d.phoneSignInInfo.captchaResponse===Fo){Be(t?.type===Hc,h,"argument-error");let g=await Cd(h,d,t);return h_(h,g)}return h_(h,d)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Mo(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Fo){Be(t?.type===Hc,c,"argument-error");let h=await Cd(c,l,t);return i_(c,h)}return i_(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function Cd(r,e,t){Be(t.type===Hc,r,"argument-error");let n=await t.verify();Be(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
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
 */var Qo=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Vs(e)}verifyPhoneNumber(e,t){return AA(this.auth,e,ze(t))}static credential(e,t){return qo._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?qo._fromTokenResponse(t,n):null}};Qo.PROVIDER_ID="phone";Qo.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function Q_(r,e){return e?Zn(e):(Be(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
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
 */var Yo=class extends ks{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return zi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return zi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return zi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function vA(r){return iA(r.auth,new Yo(r),r.bypassAuthState)}function SA(r){let{auth:e,user:t}=r;return Be(t,e,"internal-error"),sA(t,new Yo(r),r.bypassAuthState)}async function RA(r){let{auth:e,user:t}=r;return Be(t,e,"internal-error"),rA(t,new Yo(r),r.bypassAuthState)}/**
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
 */var al=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(h){this.reject(h);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return vA;case"linkViaPopup":case"linkViaRedirect":return RA;case"reauthViaPopup":case"reauthViaRedirect":return SA;default:_n(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var PA=new Ns(2e3,1e4);async function Kd(r,e,t){if(Qt(r.app))return Promise.reject(sn(r,"operation-not-supported-in-this-environment"));let n=Vs(r);y0(r,e,$o);let s=Q_(n,t);return new ol(n,"signInViaPopup",e,s).executeNotNull()}var ol=class r extends al{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Be(e,this.auth,"internal-error"),e}async onExecution(){Ps(this.filter.length===1,"Popup operations only handle one event");let e=$d();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(sn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(sn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(sn(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,PA.get())}};e()}};ol.currentPopupAction=null;/**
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
 */var NA="pendingRedirect",jc=new Map,Nd=class extends al{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=jc.get(this.auth._key());if(!e){try{let n=await kA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}jc.set(this.auth._key(),e)}return this.bypassAuthState||jc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function kA(r,e){let t=LA(e),n=xA(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}function OA(r,e){jc.set(r._key(),e)}function xA(r){return Zn(r._redirectPersistence)}function LA(r){return Uc(NA,r.config.apiKey,r.name)}/**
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
 */async function FA(r,e,t=!1){if(Qt(r.app))return Promise.reject(Rs(r));let n=Vs(r),s=Q_(n,e),a=await new Nd(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}/**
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
 */var MA=600*1e3,kd=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!VA(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Y_(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(sn(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=MA&&this.cachedEventUids.clear(),this.cachedEventUids.has(B_(e))}saveEventToCache(e){this.cachedEventUids.add(B_(e)),this.lastProcessedEventTime=Date.now()}};function B_(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function Y_({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function VA(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Y_(r);default:return!1}}/**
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
 */async function GA(r,e={}){return St(r,"GET","/v1/projects",e)}/**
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
 */var UA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,HA=/^https?/;async function jA(r){if(r.config.emulator)return;let{authorizedDomains:e}=await GA(r);for(let t of e)try{if(qA(t))return}catch{}_n(r,"unauthorized-domain")}function qA(r){let e=_d(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!HA.test(t))return!1;if(UA.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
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
 */var $A=new Ns(3e4,6e4);function d_(){let r=On().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function KA(r){return new Promise((e,t)=>{function n(){d_(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{d_(),t(sn(r,"network-request-failed"))},timeout:$A.get()})}if(On().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(On().gapi?.load)n();else{let s=M_("iframefcb");return On()[s]=()=>{gapi.load?n():t(sn(r,"network-request-failed"))},F_(`${G0()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw qc=null,e})}var qc=null;function JA(r){return qc=qc||KA(r),qc}/**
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
 */var zA=new Ns(5e3,15e3),WA="__/auth/iframe",QA="emulator/auth/iframe",YA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},XA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function ZA(r){let e=r.config;Be(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?Md(e,QA):`https://${r.config.authDomain}/${WA}`,n={apiKey:e.apiKey,appName:r.name,v:Sr},s=XA.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${qi(n).slice(1)}`}async function ev(r){let e=await JA(r),t=On().gapi;return Be(t,r,"internal-error"),e.open({where:document.body,url:ZA(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:YA,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=sn(r,"network-request-failed"),o=On().setTimeout(()=>{i(a)},zA.get());function c(){On().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}/**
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
 */var tv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},nv=500,rv=600,sv="_blank",iv="http://localhost",ul=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function av(r,e,t,n=nv,s=rv){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...tv,width:n.toString(),height:s.toString(),top:i,left:a},l=Ye().toLowerCase();t&&(o=R_(l)?sv:t),v_(l)&&(e=e||iv,c.scrollbars="yes");let h=Object.entries(c).reduce((g,[w,p])=>`${g}${w}=${p},`,"");if(O0(l)&&o!=="_self")return ov(e||"",o),new ul(null);let d=window.open(e||"",o,h);Be(d,r,"popup-blocked");try{d.focus()}catch{}return new ul(d)}function ov(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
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
 */var uv="__/auth/handler",cv="emulator/auth/handler",lv=encodeURIComponent("fac");async function f_(r,e,t,n,s,i){Be(r.config.authDomain,r,"auth-domain-config-required"),Be(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Sr,eventId:s};if(e instanceof $o){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",RE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,d]of Object.entries(i||{}))a[h]=d}if(e instanceof xs){let h=e.getScopes().filter(d=>d!=="");h.length>0&&(a.scopes=h.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let h of Object.keys(o))o[h]===void 0&&delete o[h];let c=await r._getAppCheckToken(),l=c?`#${lv}=${encodeURIComponent(c)}`:"";return`${hv(r)}?${qi(o).slice(1)}${l}`}function hv({config:r}){return r.emulator?Md(r,cv):`https://${r.authDomain}/${uv}`}/**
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
 */var Ed="webStorageSupport",Od=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=qd,this._completeRedirectFn=FA,this._overrideRedirectResult=OA}async _openPopup(e,t,n,s){Ps(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await f_(e,t,n,_d(),s);return av(e,i,$d())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await f_(e,t,n,_d(),s);return dA(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(Ps(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await ev(e),n=new kd(e);return t.register("authEvent",s=>(Be(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ed,{type:Ed},s=>{let i=s?.[0]?.[Ed];i!==void 0&&t(!!i),_n(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=jA(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return x_()||S_()||Ud()}},X_=Od,cl=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return kn("unexpected MultiFactorSessionType")}}},xd=class r extends cl{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return aA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return TA(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ll=class{constructor(){}static assertion(e){return xd._fromCredential(e)}};ll.FACTOR_ID="phone";var hl=class{static assertionForEnrollment(e,t){return Bl._fromSecret(e,t)}static assertionForSignIn(e,t){return Bl._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;Be(typeof t.user?.auth<"u","internal-error");let n=await oA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return dl._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};hl.FACTOR_ID="totp";var Bl=class r extends cl{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return Be(typeof this.secret<"u",e,"argument-error"),uA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Be(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return bA(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},dl=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Vc(e)||Vc(t))&&(n=!0),n&&(Vc(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Vc(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Vc(r){return typeof r>"u"||r?.length===0}var p_="@firebase/auth",g_="1.13.13";/**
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
 */var Ld=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Be(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function Bv(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function dv(r){vr(new rn("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;Be(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:L_(r)},l=new bd(n,s,i,c);return j0(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),vr(new rn("auth-internal",e=>{let t=Vs(e.getProvider("auth").getImmediate());return(n=>new Ld(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),En(p_,g_,Bv(r)),En(p_,g_,"esm2020")}/**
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
 */function fv(){return document.getElementsByTagName("head")?.[0]??document}function pv(r){return new Promise((e,t)=>{let n=document.createElement("script");try{YE(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=sn("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",fv().appendChild(n)})}/**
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
 */var gv=300,mv=WB("authIdTokenMaxAge")||gv,m_=null,Cv=r=>async e=>{let t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>mv)return;let s=t?.token;m_!==s&&(m_=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Jd(r=dd()){let e=Ji(r,"auth");if(e.isInitialized())return e.getImmediate();let t=V_(r,{popupRedirectResolver:X_,persistence:[W_,$_,qd]}),n=WB("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(n,location.origin);if(location.origin===i.origin){let a=Cv(i.toString());q_(t,a,()=>a(t.currentUser)),j_(t,o=>a(o))}}let s=wE("auth");return s&&G_(t,`http://${s}`),t}M0({loadJS:pv,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});dv("Browser");var Z_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},ey={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var er,zd;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(R,A){function v(){}v.prototype=A.prototype,R.F=A.prototype,R.prototype=new v,R.prototype.constructor=R,R.D=function(O,S,L){for(var T=Array(arguments.length-2),je=2;je<arguments.length;je++)T[je-2]=arguments[je];return A.prototype[S].apply(O,T)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(R,A,v){v||(v=0);let O=Array(16);if(typeof A=="string")for(var S=0;S<16;++S)O[S]=A.charCodeAt(v++)|A.charCodeAt(v++)<<8|A.charCodeAt(v++)<<16|A.charCodeAt(v++)<<24;else for(S=0;S<16;++S)O[S]=A[v++]|A[v++]<<8|A[v++]<<16|A[v++]<<24;A=R.g[0],v=R.g[1],S=R.g[2];let L=R.g[3],T;T=A+(L^v&(S^L))+O[0]+3614090360&4294967295,A=v+(T<<7&4294967295|T>>>25),T=L+(S^A&(v^S))+O[1]+3905402710&4294967295,L=A+(T<<12&4294967295|T>>>20),T=S+(v^L&(A^v))+O[2]+606105819&4294967295,S=L+(T<<17&4294967295|T>>>15),T=v+(A^S&(L^A))+O[3]+3250441966&4294967295,v=S+(T<<22&4294967295|T>>>10),T=A+(L^v&(S^L))+O[4]+4118548399&4294967295,A=v+(T<<7&4294967295|T>>>25),T=L+(S^A&(v^S))+O[5]+1200080426&4294967295,L=A+(T<<12&4294967295|T>>>20),T=S+(v^L&(A^v))+O[6]+2821735955&4294967295,S=L+(T<<17&4294967295|T>>>15),T=v+(A^S&(L^A))+O[7]+4249261313&4294967295,v=S+(T<<22&4294967295|T>>>10),T=A+(L^v&(S^L))+O[8]+1770035416&4294967295,A=v+(T<<7&4294967295|T>>>25),T=L+(S^A&(v^S))+O[9]+2336552879&4294967295,L=A+(T<<12&4294967295|T>>>20),T=S+(v^L&(A^v))+O[10]+4294925233&4294967295,S=L+(T<<17&4294967295|T>>>15),T=v+(A^S&(L^A))+O[11]+2304563134&4294967295,v=S+(T<<22&4294967295|T>>>10),T=A+(L^v&(S^L))+O[12]+1804603682&4294967295,A=v+(T<<7&4294967295|T>>>25),T=L+(S^A&(v^S))+O[13]+4254626195&4294967295,L=A+(T<<12&4294967295|T>>>20),T=S+(v^L&(A^v))+O[14]+2792965006&4294967295,S=L+(T<<17&4294967295|T>>>15),T=v+(A^S&(L^A))+O[15]+1236535329&4294967295,v=S+(T<<22&4294967295|T>>>10),T=A+(S^L&(v^S))+O[1]+4129170786&4294967295,A=v+(T<<5&4294967295|T>>>27),T=L+(v^S&(A^v))+O[6]+3225465664&4294967295,L=A+(T<<9&4294967295|T>>>23),T=S+(A^v&(L^A))+O[11]+643717713&4294967295,S=L+(T<<14&4294967295|T>>>18),T=v+(L^A&(S^L))+O[0]+3921069994&4294967295,v=S+(T<<20&4294967295|T>>>12),T=A+(S^L&(v^S))+O[5]+3593408605&4294967295,A=v+(T<<5&4294967295|T>>>27),T=L+(v^S&(A^v))+O[10]+38016083&4294967295,L=A+(T<<9&4294967295|T>>>23),T=S+(A^v&(L^A))+O[15]+3634488961&4294967295,S=L+(T<<14&4294967295|T>>>18),T=v+(L^A&(S^L))+O[4]+3889429448&4294967295,v=S+(T<<20&4294967295|T>>>12),T=A+(S^L&(v^S))+O[9]+568446438&4294967295,A=v+(T<<5&4294967295|T>>>27),T=L+(v^S&(A^v))+O[14]+3275163606&4294967295,L=A+(T<<9&4294967295|T>>>23),T=S+(A^v&(L^A))+O[3]+4107603335&4294967295,S=L+(T<<14&4294967295|T>>>18),T=v+(L^A&(S^L))+O[8]+1163531501&4294967295,v=S+(T<<20&4294967295|T>>>12),T=A+(S^L&(v^S))+O[13]+2850285829&4294967295,A=v+(T<<5&4294967295|T>>>27),T=L+(v^S&(A^v))+O[2]+4243563512&4294967295,L=A+(T<<9&4294967295|T>>>23),T=S+(A^v&(L^A))+O[7]+1735328473&4294967295,S=L+(T<<14&4294967295|T>>>18),T=v+(L^A&(S^L))+O[12]+2368359562&4294967295,v=S+(T<<20&4294967295|T>>>12),T=A+(v^S^L)+O[5]+4294588738&4294967295,A=v+(T<<4&4294967295|T>>>28),T=L+(A^v^S)+O[8]+2272392833&4294967295,L=A+(T<<11&4294967295|T>>>21),T=S+(L^A^v)+O[11]+1839030562&4294967295,S=L+(T<<16&4294967295|T>>>16),T=v+(S^L^A)+O[14]+4259657740&4294967295,v=S+(T<<23&4294967295|T>>>9),T=A+(v^S^L)+O[1]+2763975236&4294967295,A=v+(T<<4&4294967295|T>>>28),T=L+(A^v^S)+O[4]+1272893353&4294967295,L=A+(T<<11&4294967295|T>>>21),T=S+(L^A^v)+O[7]+4139469664&4294967295,S=L+(T<<16&4294967295|T>>>16),T=v+(S^L^A)+O[10]+3200236656&4294967295,v=S+(T<<23&4294967295|T>>>9),T=A+(v^S^L)+O[13]+681279174&4294967295,A=v+(T<<4&4294967295|T>>>28),T=L+(A^v^S)+O[0]+3936430074&4294967295,L=A+(T<<11&4294967295|T>>>21),T=S+(L^A^v)+O[3]+3572445317&4294967295,S=L+(T<<16&4294967295|T>>>16),T=v+(S^L^A)+O[6]+76029189&4294967295,v=S+(T<<23&4294967295|T>>>9),T=A+(v^S^L)+O[9]+3654602809&4294967295,A=v+(T<<4&4294967295|T>>>28),T=L+(A^v^S)+O[12]+3873151461&4294967295,L=A+(T<<11&4294967295|T>>>21),T=S+(L^A^v)+O[15]+530742520&4294967295,S=L+(T<<16&4294967295|T>>>16),T=v+(S^L^A)+O[2]+3299628645&4294967295,v=S+(T<<23&4294967295|T>>>9),T=A+(S^(v|~L))+O[0]+4096336452&4294967295,A=v+(T<<6&4294967295|T>>>26),T=L+(v^(A|~S))+O[7]+1126891415&4294967295,L=A+(T<<10&4294967295|T>>>22),T=S+(A^(L|~v))+O[14]+2878612391&4294967295,S=L+(T<<15&4294967295|T>>>17),T=v+(L^(S|~A))+O[5]+4237533241&4294967295,v=S+(T<<21&4294967295|T>>>11),T=A+(S^(v|~L))+O[12]+1700485571&4294967295,A=v+(T<<6&4294967295|T>>>26),T=L+(v^(A|~S))+O[3]+2399980690&4294967295,L=A+(T<<10&4294967295|T>>>22),T=S+(A^(L|~v))+O[10]+4293915773&4294967295,S=L+(T<<15&4294967295|T>>>17),T=v+(L^(S|~A))+O[1]+2240044497&4294967295,v=S+(T<<21&4294967295|T>>>11),T=A+(S^(v|~L))+O[8]+1873313359&4294967295,A=v+(T<<6&4294967295|T>>>26),T=L+(v^(A|~S))+O[15]+4264355552&4294967295,L=A+(T<<10&4294967295|T>>>22),T=S+(A^(L|~v))+O[6]+2734768916&4294967295,S=L+(T<<15&4294967295|T>>>17),T=v+(L^(S|~A))+O[13]+1309151649&4294967295,v=S+(T<<21&4294967295|T>>>11),T=A+(S^(v|~L))+O[4]+4149444226&4294967295,A=v+(T<<6&4294967295|T>>>26),T=L+(v^(A|~S))+O[11]+3174756917&4294967295,L=A+(T<<10&4294967295|T>>>22),T=S+(A^(L|~v))+O[2]+718787259&4294967295,S=L+(T<<15&4294967295|T>>>17),T=v+(L^(S|~A))+O[9]+3951481745&4294967295,R.g[0]=R.g[0]+A&4294967295,R.g[1]=R.g[1]+(S+(T<<21&4294967295|T>>>11))&4294967295,R.g[2]=R.g[2]+S&4294967295,R.g[3]=R.g[3]+L&4294967295}n.prototype.v=function(R,A){A===void 0&&(A=R.length);let v=A-this.blockSize,O=this.C,S=this.h,L=0;for(;L<A;){if(S==0)for(;L<=v;)s(this,R,L),L+=this.blockSize;if(typeof R=="string"){for(;L<A;)if(O[S++]=R.charCodeAt(L++),S==this.blockSize){s(this,O),S=0;break}}else for(;L<A;)if(O[S++]=R[L++],S==this.blockSize){s(this,O),S=0;break}}this.h=S,this.o+=A},n.prototype.A=function(){var R=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);R[0]=128;for(var A=1;A<R.length-8;++A)R[A]=0;A=this.o*8;for(var v=R.length-8;v<R.length;++v)R[v]=A&255,A/=256;for(this.v(R),R=Array(16),A=0,v=0;v<4;++v)for(let O=0;O<32;O+=8)R[A++]=this.g[v]>>>O&255;return R};function i(R,A){var v=o;return Object.prototype.hasOwnProperty.call(v,R)?v[R]:v[R]=A(R)}function a(R,A){this.h=A;let v=[],O=!0;for(let S=R.length-1;S>=0;S--){let L=R[S]|0;O&&L==A||(v[S]=L,O=!1)}this.g=v}var o={};function c(R){return-128<=R&&R<128?i(R,function(A){return new a([A|0],A<0?-1:0)}):new a([R|0],R<0?-1:0)}function l(R){if(isNaN(R)||!isFinite(R))return d;if(R<0)return x(l(-R));let A=[],v=1;for(let O=0;R>=v;O++)A[O]=R/v|0,v*=4294967296;return new a(A,0)}function h(R,A){if(R.length==0)throw Error("number format error: empty string");if(A=A||10,A<2||36<A)throw Error("radix out of range: "+A);if(R.charAt(0)=="-")return x(h(R.substring(1),A));if(R.indexOf("-")>=0)throw Error('number format error: interior "-" character');let v=l(Math.pow(A,8)),O=d;for(let L=0;L<R.length;L+=8){var S=Math.min(8,R.length-L);let T=parseInt(R.substring(L,L+S),A);S<8?(S=l(Math.pow(A,S)),O=O.j(S).add(l(T))):(O=O.j(v),O=O.add(l(T)))}return O}var d=c(0),g=c(1),w=c(16777216);r=a.prototype,r.m=function(){if(N(this))return-x(this).m();let R=0,A=1;for(let v=0;v<this.g.length;v++){let O=this.i(v);R+=(O>=0?O:4294967296+O)*A,A*=4294967296}return R},r.toString=function(R){if(R=R||10,R<2||36<R)throw Error("radix out of range: "+R);if(p(this))return"0";if(N(this))return"-"+x(this).toString(R);let A=l(Math.pow(R,6));var v=this;let O="";for(;;){let S=oe(v,A).g;v=z(v,S.j(A));let L=((v.g.length>0?v.g[0]:v.h)>>>0).toString(R);if(v=S,p(v))return L+O;for(;L.length<6;)L="0"+L;O=L+O}},r.i=function(R){return R<0?0:R<this.g.length?this.g[R]:this.h};function p(R){if(R.h!=0)return!1;for(let A=0;A<R.g.length;A++)if(R.g[A]!=0)return!1;return!0}function N(R){return R.h==-1}r.l=function(R){return R=z(this,R),N(R)?-1:p(R)?0:1};function x(R){let A=R.g.length,v=[];for(let O=0;O<A;O++)v[O]=~R.g[O];return new a(v,~R.h).add(g)}r.abs=function(){return N(this)?x(this):this},r.add=function(R){let A=Math.max(this.g.length,R.g.length),v=[],O=0;for(let S=0;S<=A;S++){let L=O+(this.i(S)&65535)+(R.i(S)&65535),T=(L>>>16)+(this.i(S)>>>16)+(R.i(S)>>>16);O=T>>>16,L&=65535,T&=65535,v[S]=T<<16|L}return new a(v,v[v.length-1]&-2147483648?-1:0)};function z(R,A){return R.add(x(A))}r.j=function(R){if(p(this)||p(R))return d;if(N(this))return N(R)?x(this).j(x(R)):x(x(this).j(R));if(N(R))return x(this.j(x(R)));if(this.l(w)<0&&R.l(w)<0)return l(this.m()*R.m());let A=this.g.length+R.g.length,v=[];for(var O=0;O<2*A;O++)v[O]=0;for(O=0;O<this.g.length;O++)for(let S=0;S<R.g.length;S++){let L=this.i(O)>>>16,T=this.i(O)&65535,je=R.i(S)>>>16,bn=R.i(S)&65535;v[2*O+2*S]+=T*bn,te(v,2*O+2*S),v[2*O+2*S+1]+=L*bn,te(v,2*O+2*S+1),v[2*O+2*S+1]+=T*je,te(v,2*O+2*S+1),v[2*O+2*S+2]+=L*je,te(v,2*O+2*S+2)}for(R=0;R<A;R++)v[R]=v[2*R+1]<<16|v[2*R];for(R=A;R<2*A;R++)v[R]=0;return new a(v,0)};function te(R,A){for(;(R[A]&65535)!=R[A];)R[A+1]+=R[A]>>>16,R[A]&=65535,A++}function Y(R,A){this.g=R,this.h=A}function oe(R,A){if(p(A))throw Error("division by zero");if(p(R))return new Y(d,d);if(N(R))return A=oe(x(R),A),new Y(x(A.g),x(A.h));if(N(A))return A=oe(R,x(A)),new Y(x(A.g),A.h);if(R.g.length>30){if(N(R)||N(A))throw Error("slowDivide_ only works with positive integers.");for(var v=g,O=A;O.l(R)<=0;)v=we(v),O=we(O);var S=fe(v,1),L=fe(O,1);for(O=fe(O,2),v=fe(v,2);!p(O);){var T=L.add(O);T.l(R)<=0&&(S=S.add(v),L=T),O=fe(O,1),v=fe(v,1)}return A=z(R,S.j(A)),new Y(S,A)}for(S=d;R.l(A)>=0;){for(v=Math.max(1,Math.floor(R.m()/A.m())),O=Math.ceil(Math.log(v)/Math.LN2),O=O<=48?1:Math.pow(2,O-48),L=l(v),T=L.j(A);N(T)||T.l(R)>0;)v-=O,L=l(v),T=L.j(A);p(L)&&(L=g),S=S.add(L),R=z(R,T)}return new Y(S,R)}r.B=function(R){return oe(this,R).h},r.and=function(R){let A=Math.max(this.g.length,R.g.length),v=[];for(let O=0;O<A;O++)v[O]=this.i(O)&R.i(O);return new a(v,this.h&R.h)},r.or=function(R){let A=Math.max(this.g.length,R.g.length),v=[];for(let O=0;O<A;O++)v[O]=this.i(O)|R.i(O);return new a(v,this.h|R.h)},r.xor=function(R){let A=Math.max(this.g.length,R.g.length),v=[];for(let O=0;O<A;O++)v[O]=this.i(O)^R.i(O);return new a(v,this.h^R.h)};function we(R){let A=R.g.length+1,v=[];for(let O=0;O<A;O++)v[O]=R.i(O)<<1|R.i(O-1)>>>31;return new a(v,R.h)}function fe(R,A){let v=A>>5;A%=32;let O=R.g.length-v,S=[];for(let L=0;L<O;L++)S[L]=A>0?R.i(L+v)>>>A|R.i(L+v+1)<<32-A:R.i(L+v);return new a(S,R.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,zd=ey.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,er=ey.Integer=a}).apply(typeof Z_<"u"?Z_:typeof self<"u"?self:typeof window<"u"?window:{});function dt(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var gl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},tr={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Wd,Ev,Xi,Qd,Zo,ml,Yd,Xd,Zd;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof gl=="object"&&gl];for(var B=0;B<u.length;++B){var f=u[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,B){if(B)e:{var f=n;u=u.split(".");for(var C=0;C<u.length-1;C++){var F=u[C];if(!(F in f))break e;f=f[F]}u=u[u.length-1],C=f[u],B=B(C),B!=C&&B!=null&&e(f,u,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(B){var f=[],C;for(C in B)Object.prototype.hasOwnProperty.call(B,C)&&f.push([C,B[C]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var B=typeof u;return B=="object"&&u!=null||B=="function"}function c(u,B,f){return u.call.apply(u.bind,arguments)}function l(u,B,f){return l=c,l.apply(null,arguments)}function h(u,B){var f=Array.prototype.slice.call(arguments,1);return function(){var C=f.slice();return C.push.apply(C,arguments),u.apply(this,C)}}function d(u,B){function f(){}f.prototype=B.prototype,u.Z=B.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(C,F,G){for(var ie=Array(arguments.length-2),be=2;be<arguments.length;be++)ie[be-2]=arguments[be];return B.prototype[F].apply(C,ie)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function w(u){let B=u.length;if(B>0){let f=Array(B);for(let C=0;C<B;C++)f[C]=u[C];return f}return[]}function p(u,B){for(let C=1;C<arguments.length;C++){let F=arguments[C];var f=typeof F;if(f=f!="object"?f:F?Array.isArray(F)?"array":f:"null",f=="array"||f=="object"&&typeof F.length=="number"){f=u.length||0;let G=F.length||0;u.length=f+G;for(let ie=0;ie<G;ie++)u[f+ie]=F[ie]}else u.push(F)}}class N{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function x(u){a.setTimeout(()=>{throw u},0)}function z(){var u=R;let B=null;return u.g&&(B=u.g,u.g=u.g.next,u.g||(u.h=null),B.next=null),B}class te{constructor(){this.h=this.g=null}add(B,f){let C=Y.get();C.set(B,f),this.h?this.h.next=C:this.g=C,this.h=C}}var Y=new N(()=>new oe,u=>u.reset());class oe{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let we,fe=!1,R=new te,A=()=>{let u=Promise.resolve(void 0);we=()=>{u.then(v)}};function v(){for(var u;u=z();){try{u.h.call(u.g)}catch(f){x(f)}var B=Y;B.j(u),B.h<100&&(B.h++,u.next=B.g,B.g=u)}fe=!1}function O(){this.u=this.u,this.C=this.C}O.prototype.u=!1,O.prototype.dispose=function(){this.u||(this.u=!0,this.N())},O.prototype[Symbol.dispose]=function(){this.dispose()},O.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function S(u,B){this.type=u,this.g=this.target=B,this.defaultPrevented=!1}S.prototype.h=function(){this.defaultPrevented=!0};var L=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,B=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return u})();function T(u){return/^[\s\xa0]*$/.test(u)}function je(u,B){S.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,B)}d(je,S),je.prototype.init=function(u,B){let f=this.type=u.type,C=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=B,B=u.relatedTarget,B||(f=="mouseover"?B=u.fromElement:f=="mouseout"&&(B=u.toElement)),this.relatedTarget=B,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&je.Z.h.call(this)},je.prototype.h=function(){je.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var bn="closure_listenable_"+(Math.random()*1e6|0),oo=0;function Cc(u,B,f,C,F){this.listener=u,this.proxy=null,this.src=B,this.type=f,this.capture=!!C,this.ha=F,this.key=++oo,this.da=this.fa=!1}function pn(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function fs(u,B,f){for(let C in u)B.call(f,u[C],C,u)}function ps(u,B){for(let f in u)B.call(void 0,u[f],f,u)}function uo(u){let B={};for(let f in u)B[f]=u[f];return B}let Mi="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function co(u,B){let f,C;for(let F=1;F<arguments.length;F++){C=arguments[F];for(f in C)u[f]=C[f];for(let G=0;G<Mi.length;G++)f=Mi[G],Object.prototype.hasOwnProperty.call(C,f)&&(u[f]=C[f])}}function Jn(u){this.src=u,this.g={},this.h=0}Jn.prototype.add=function(u,B,f,C,F){let G=u.toString();u=this.g[G],u||(u=this.g[G]=[],this.h++);let ie=gs(u,B,C,F);return ie>-1?(B=u[ie],f||(B.fa=!1)):(B=new Cc(B,this.src,G,!!C,F),B.fa=f,u.push(B)),B};function An(u,B){let f=B.type;if(f in u.g){var C=u.g[f],F=Array.prototype.indexOf.call(C,B,void 0),G;(G=F>=0)&&Array.prototype.splice.call(C,F,1),G&&(pn(B),u.g[f].length==0&&(delete u.g[f],u.h--))}}function gs(u,B,f,C){for(let F=0;F<u.length;++F){let G=u[F];if(!G.da&&G.listener==B&&G.capture==!!f&&G.ha==C)return F}return-1}var lo="closure_lm_"+(Math.random()*1e6|0),zn={};function Cr(u,B,f,C,F){if(Array.isArray(B)){for(let G=0;G<B.length;G++)Cr(u,B[G],f,C,F);return null}return f=fo(f),u&&u[bn]?u.J(B,f,o(C)?!!C.capture:!1,F):ho(u,B,f,!1,C,F)}function ho(u,B,f,C,F,G){if(!B)throw Error("Invalid event type");let ie=o(F)?!!F.capture:!!F,be=Lt(u);if(be||(u[lo]=be=new Jn(u)),f=be.add(B,f,C,ie,G),f.proxy)return f;if(C=ms(),f.proxy=C,C.src=u,C.listener=f,u.addEventListener)L||(F=ie),F===void 0&&(F=!1),u.addEventListener(B.toString(),C,F);else if(u.attachEvent)u.attachEvent(gn(B.toString()),C);else if(u.addListener&&u.removeListener)u.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return f}function ms(){function u(f){return B.call(u.src,u.listener,f)}let B=Ht;return u}function Vi(u,B,f,C,F){if(Array.isArray(B))for(var G=0;G<B.length;G++)Vi(u,B[G],f,C,F);else C=o(C)?!!C.capture:!!C,f=fo(f),u&&u[bn]?(u=u.i,G=String(B).toString(),G in u.g&&(B=u.g[G],f=gs(B,f,C,F),f>-1&&(pn(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete u.g[G],u.h--)))):u&&(u=Lt(u))&&(B=u.g[B.toString()],u=-1,B&&(u=gs(B,f,C,F)),(f=u>-1?B[u]:null)&&Bo(f))}function Bo(u){if(typeof u!="number"&&u&&!u.da){var B=u.src;if(B&&B[bn])An(B.i,u);else{var f=u.type,C=u.proxy;B.removeEventListener?B.removeEventListener(f,C,u.capture):B.detachEvent?B.detachEvent(gn(f),C):B.addListener&&B.removeListener&&B.removeListener(C),(f=Lt(B))?(An(f,u),f.h==0&&(f.src=null,B[lo]=null)):pn(u)}}}function gn(u){return u in zn?zn[u]:zn[u]="on"+u}function Ht(u,B){if(u.da)u=!0;else{B=new je(B,this);let f=u.listener,C=u.ha||u.src;u.fa&&Bo(u),u=f.call(C,B)}return u}function Lt(u){return u=u[lo],u instanceof Jn?u:null}var Wn="__closure_events_fn_"+(Math.random()*1e9>>>0);function fo(u){return typeof u=="function"?u:(u[Wn]||(u[Wn]=function(B){return u.handleEvent(B)}),u[Wn])}function it(){O.call(this),this.i=new Jn(this),this.M=this,this.G=null}d(it,O),it.prototype[bn]=!0,it.prototype.removeEventListener=function(u,B,f,C){Vi(this,u,B,f,C)};function yt(u,B){var f,C=u.G;if(C)for(f=[];C;C=C.G)f.push(C);if(u=u.M,C=B.type||B,typeof B=="string")B=new S(B,u);else if(B instanceof S)B.target=B.target||u;else{var F=B;B=new S(C,u),co(B,F)}F=!0;let G,ie;if(f)for(ie=f.length-1;ie>=0;ie--)G=B.g=f[ie],F=Gi(G,C,!0,B)&&F;if(G=B.g=u,F=Gi(G,C,!0,B)&&F,F=Gi(G,C,!1,B)&&F,f)for(ie=0;ie<f.length;ie++)G=B.g=f[ie],F=Gi(G,C,!1,B)&&F}it.prototype.N=function(){if(it.Z.N.call(this),this.i){var u=this.i;for(let B in u.g){let f=u.g[B];for(let C=0;C<f.length;C++)pn(f[C]);delete u.g[B],u.h--}}this.G=null},it.prototype.J=function(u,B,f,C){return this.i.add(String(u),B,!1,f,C)},it.prototype.K=function(u,B,f,C){return this.i.add(String(u),B,!0,f,C)};function Gi(u,B,f,C){if(B=u.i.g[String(B)],!B)return!0;B=B.concat();let F=!0;for(let G=0;G<B.length;++G){let ie=B[G];if(ie&&!ie.da&&ie.capture==f){let be=ie.listener,ot=ie.ha||ie.src;ie.fa&&An(u.i,ie),F=be.call(ot,C)!==!1&&F}}return F&&!C.defaultPrevented}function SB(u,B){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(u,B||0)}function Ec(u){u.g=SB(()=>{u.g=null,u.i&&(u.i=!1,Ec(u))},u.l);let B=u.h;u.h=null,u.m.apply(null,B)}class Er extends O{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:Ec(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Cs(u){O.call(this),this.h=u,this.g={}}d(Cs,O);var po=[];function go(u){fs(u.g,function(B,f){this.g.hasOwnProperty(f)&&Bo(B)},u),u.g={}}Cs.prototype.N=function(){Cs.Z.N.call(this),go(this)},Cs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var _r=a.JSON.stringify,Es=a.JSON.parse,vn=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function At(){}function De(){}var _s={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Ft(){S.call(this,"d")}d(Ft,S);function ge(){S.call(this,"c")}d(ge,S);var mn={},vt=null;function ys(){return vt=vt||new it}mn.Ia="serverreachability";function mo(u){S.call(this,mn.Ia,u)}d(mo,S);function yr(u){let B=ys();yt(B,new mo(B))}mn.STAT_EVENT="statevent";function Co(u,B){S.call(this,mn.STAT_EVENT,u),this.stat=B}d(Co,S);function at(u){let B=ys();yt(B,new Co(B,u))}mn.Ja="timingevent";function Eo(u,B){S.call(this,mn.Ja,u),this.size=B}d(Eo,S);function ws(u,B){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},B)}function Is(){this.g=!0}Is.prototype.ua=function(){this.g=!1};function m(u,B,f,C,F,G){u.info(function(){if(u.g)if(G){var ie="",be=G.split("&");for(let Ue=0;Ue<be.length;Ue++){var ot=be[Ue].split("=");if(ot.length>1){let ht=ot[0];ot=ot[1];let Rn=ht.split("_");ie=Rn.length>=2&&Rn[1]=="type"?ie+(ht+"="+ot+"&"):ie+(ht+"=redacted&")}}}else ie=null;else ie=G;return"XMLHTTP REQ ("+C+") [attempt "+F+"]: "+B+`
`+f+`
`+ie})}function I(u,B,f,C,F,G,ie){u.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+F+"]: "+B+`
`+f+`
`+G+" "+ie})}function b(u,B,f,C){u.info(function(){return"XMLHTTP TEXT ("+B+"): "+E(u,f)+(C?" "+C:"")})}function _(u,B){u.info(function(){return"TIMEOUT: "+B})}Is.prototype.info=function(){};function E(u,B){if(!u.g)return B;if(!B)return null;try{let G=JSON.parse(B);if(G){for(u=0;u<G.length;u++)if(Array.isArray(G[u])){var f=G[u];if(!(f.length<2)){var C=f[1];if(Array.isArray(C)&&!(C.length<1)){var F=C[0];if(F!="noop"&&F!="stop"&&F!="close")for(let ie=1;ie<C.length;ie++)C[ie]=""}}}}return _r(G)}catch{return B}}var U={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},X={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},_e;function J(){}d(J,At),J.prototype.g=function(){return new XMLHttpRequest},_e=new J;function K(u){return encodeURIComponent(String(u))}function ye(u){var B=1;u=u.split(":");let f=[];for(;B>0&&u.length;)f.push(u.shift()),B--;return u.length&&f.push(u.join(":")),f}function Ce(u,B,f,C){this.j=u,this.i=B,this.l=f,this.S=C||1,this.V=new Cs(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Me}function Me(){this.i=null,this.g="",this.h=!1}var xC={},RB={};function PB(u,B,f){u.M=1,u.A=yc(Sn(B)),u.u=f,u.R=!0,LC(u,null)}function LC(u,B){u.F=Date.now(),_c(u),u.B=Sn(u.A);var f=u.B,C=u.S;Array.isArray(C)||(C=[String(C)]),WC(f.i,"t",C),u.C=0,f=u.j.L,u.h=new Me,u.g=dE(u.j,f?B:null,!u.u),u.P>0&&(u.O=new Er(l(u.Y,u,u.g),u.P)),B=u.V,f=u.g,C=u.ba;var F="readystatechange";Array.isArray(F)||(F&&(po[0]=F.toString()),F=po);for(let G=0;G<F.length;G++){let ie=Cr(f,F[G],C||B.handleEvent,!1,B.h||B);if(!ie)break;B.g[ie.key]=ie}B=u.J?uo(u.J):{},u.u?(u.v||(u.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,B)):(u.v="GET",u.g.ea(u.B,u.v,null,B)),yr(),m(u.i,u.v,u.B,u.l,u.S,u.u)}Ce.prototype.ba=function(u){u=u.target;let B=this.O;B&&Dr(u)==3?B.j():this.Y(u)},Ce.prototype.Y=function(u){try{if(u==this.g)e:{let be=Dr(this.g),ot=this.g.ya(),Ue=this.g.ca();if(!(be<3)&&(be!=3||this.g&&(this.h.h||this.g.la()||nE(this.g)))){this.K||be!=4||ot==7||(ot==8||Ue<=0?yr(3):yr(2)),NB(this);var B=this.g.ca();this.X=B;var f=GT(this);if(this.o=B==200,I(this.i,this.v,this.B,this.l,this.S,be,B),this.o){if(this.U&&!this.L){t:{if(this.g){var C,F=this.g;if((C=F.g?F.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(C)){var G=C;break t}}G=null}if(u=G)b(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,kB(this,u);else{this.o=!1,this.m=3,at(12),Ds(this),_o(this);break e}}if(this.R){u=!0;let ht;for(;!this.K&&this.C<f.length;)if(ht=UT(this,f),ht==RB){be==4&&(this.m=4,at(14),u=!1),b(this.i,this.l,null,"[Incomplete Response]");break}else if(ht==xC){this.m=4,at(15),b(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else b(this.i,this.l,ht,null),kB(this,ht);if(FC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),be!=4||f.length!=0||this.h.h||(this.m=1,at(16),u=!1),this.o=this.o&&u,!u)b(this.i,this.l,f,"[Invalid Chunked Response]"),Ds(this),_o(this);else if(f.length>0&&!this.W){this.W=!0;var ie=this.j;ie.g==this&&ie.aa&&!ie.P&&(ie.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),GB(ie),ie.P=!0,at(11))}}else b(this.i,this.l,f,null),kB(this,f);be==4&&Ds(this),this.o&&!this.K&&(be==4?cE(this.j,this):(this.o=!1,_c(this)))}else tb(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,at(12)):(this.m=0,at(13)),Ds(this),_o(this)}}}catch{}};function GT(u){if(!FC(u))return u.g.la();let B=nE(u.g);if(B==="")return"";let f="",C=B.length,F=Dr(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Ds(u),_o(u),"";u.h.i=new a.TextDecoder}for(let G=0;G<C;G++)u.h.h=!0,f+=u.h.i.decode(B[G],{stream:!(F&&G==C-1)});return B.length=0,u.h.g+=f,u.C=0,u.h.g}function FC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function UT(u,B){var f=u.C,C=B.indexOf(`
`,f);return C==-1?RB:(f=Number(B.substring(f,C)),isNaN(f)?xC:(C+=1,C+f>B.length?RB:(B=B.slice(C,C+f),u.C=C+f,B)))}Ce.prototype.cancel=function(){this.K=!0,Ds(this)};function _c(u){u.T=Date.now()+u.H,MC(u,u.H)}function MC(u,B){if(u.D!=null)throw Error("WatchDog timer not null");u.D=ws(l(u.aa,u),B)}function NB(u){u.D&&(a.clearTimeout(u.D),u.D=null)}Ce.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(_(this.i,this.B),this.M!=2&&(yr(),at(17)),Ds(this),this.m=2,_o(this)):MC(this,this.T-u)};function _o(u){u.j.I==0||u.K||cE(u.j,u)}function Ds(u){NB(u);var B=u.O;B&&typeof B.dispose=="function"&&B.dispose(),u.O=null,go(u.V),u.g&&(B=u.g,u.g=null,B.abort(),B.dispose())}function kB(u,B){try{var f=u.j;if(f.I!=0&&(f.g==u||OB(f.h,u))){if(!u.L&&OB(f.h,u)&&f.I==3){try{var C=f.Ba.g.parse(B)}catch{C=null}if(Array.isArray(C)&&C.length==3){var F=C;if(F[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)Ac(f),Tc(f);else break e;VB(f),at(18)}}else f.xa=F[1],0<f.xa-f.K&&F[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=ws(l(f.Va,f),6e3));UC(f.h)<=1&&f.ta&&(f.ta=void 0)}else bs(f,11)}else if((u.L||f.g==u)&&Ac(f),!T(B))for(F=f.Ba.g.parse(B),B=0;B<F.length;B++){let Ue=F[B],ht=Ue[0];if(!(ht<=f.K))if(f.K=ht,Ue=Ue[1],f.I==2)if(Ue[0]=="c"){f.M=Ue[1],f.ba=Ue[2];let Rn=Ue[3];Rn!=null&&(f.ka=Rn,f.j.info("VER="+f.ka));let As=Ue[4];As!=null&&(f.za=As,f.j.info("SVER="+f.za));let Tr=Ue[5];Tr!=null&&typeof Tr=="number"&&Tr>0&&(C=1.5*Tr,f.O=C,f.j.info("backChannelRequestTimeoutMs_="+C)),C=f;let br=u.g;if(br){let Sc=br.g?br.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Sc){var G=C.h;G.g||Sc.indexOf("spdy")==-1&&Sc.indexOf("quic")==-1&&Sc.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(xB(G,G.h),G.h=null))}if(C.G){let UB=br.g?br.g.getResponseHeader("X-HTTP-Session-Id"):null;UB&&(C.wa=UB,Ke(C.J,C.G,UB))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),C=f;var ie=u;if(C.na=BE(C,C.L?C.ba:null,C.W),ie.L){HC(C.h,ie);var be=ie,ot=C.O;ot&&(be.H=ot),be.D&&(NB(be),_c(be)),C.g=ie}else oE(C);f.i.length>0&&bc(f)}else Ue[0]!="stop"&&Ue[0]!="close"||bs(f,7);else f.I==3&&(Ue[0]=="stop"||Ue[0]=="close"?Ue[0]=="stop"?bs(f,7):MB(f):Ue[0]!="noop"&&f.l&&f.l.qa(Ue),f.A=0)}}yr(4)}catch{}}var HT=class{constructor(u,B){this.g=u,this.map=B}};function VC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function GC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function UC(u){return u.h?1:u.g?u.g.size:0}function OB(u,B){return u.h?u.h==B:u.g?u.g.has(B):!1}function xB(u,B){u.g?u.g.add(B):u.h=B}function HC(u,B){u.h&&u.h==B?u.h=null:u.g&&u.g.has(B)&&u.g.delete(B)}VC.prototype.cancel=function(){if(this.i=jC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function jC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let B=u.i;for(let f of u.g.values())B=B.concat(f.G);return B}return w(u.i)}var qC=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function jT(u,B){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let C=u[f].indexOf("="),F,G=null;C>=0?(F=u[f].substring(0,C),G=u[f].substring(C+1)):F=u[f],B(F,G?decodeURIComponent(G.replace(/\+/g," ")):"")}}}function wr(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;u instanceof wr?(this.l=u.l,yo(this,u.j),this.o=u.o,this.g=u.g,wo(this,u.u),this.h=u.h,LB(this,QC(u.i)),this.m=u.m):u&&(B=String(u).match(qC))?(this.l=!1,yo(this,B[1]||"",!0),this.o=Io(B[2]||""),this.g=Io(B[3]||"",!0),wo(this,B[4]),this.h=Io(B[5]||"",!0),LB(this,B[6]||"",!0),this.m=Io(B[7]||"")):(this.l=!1,this.i=new To(null,this.l))}wr.prototype.toString=function(){let u=[];var B=this.j;B&&u.push(Do(B,$C,!0),":");var f=this.g;return(f||B=="file")&&(u.push("//"),(B=this.o)&&u.push(Do(B,$C,!0),"@"),u.push(K(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(Do(f,f.charAt(0)=="/"?KT:$T,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",Do(f,zT)),u.join("")},wr.prototype.resolve=function(u){let B=Sn(this),f=!!u.j;f?yo(B,u.j):f=!!u.o,f?B.o=u.o:f=!!u.g,f?B.g=u.g:f=u.u!=null;var C=u.h;if(f)wo(B,u.u);else if(f=!!u.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var F=B.h.lastIndexOf("/");F!=-1&&(C=B.h.slice(0,F+1)+C)}if(F=C,F==".."||F==".")C="";else if(F.indexOf("./")!=-1||F.indexOf("/.")!=-1){C=F.lastIndexOf("/",0)==0,F=F.split("/");let G=[];for(let ie=0;ie<F.length;){let be=F[ie++];be=="."?C&&ie==F.length&&G.push(""):be==".."?((G.length>1||G.length==1&&G[0]!="")&&G.pop(),C&&ie==F.length&&G.push("")):(G.push(be),C=!0)}C=G.join("/")}else C=F}return f?B.h=C:f=u.i.toString()!=="",f?LB(B,QC(u.i)):f=!!u.m,f&&(B.m=u.m),B};function Sn(u){return new wr(u)}function yo(u,B,f){u.j=f?Io(B,!0):B,u.j&&(u.j=u.j.replace(/:$/,""))}function wo(u,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);u.u=B}else u.u=null}function LB(u,B,f){B instanceof To?(u.i=B,WT(u.i,u.l)):(f||(B=Do(B,JT)),u.i=new To(B,u.l))}function Ke(u,B,f){u.i.set(B,f)}function yc(u){return Ke(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Io(u,B){return u?B?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Do(u,B,f){return typeof u=="string"?(u=encodeURI(u).replace(B,qT),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function qT(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var $C=/[#\/\?@]/g,$T=/[#\?:]/g,KT=/[#\?]/g,JT=/[#\?@]/g,zT=/#/g;function To(u,B){this.h=this.g=null,this.i=u||null,this.j=!!B}function Ts(u){u.g||(u.g=new Map,u.h=0,u.i&&jT(u.i,function(B,f){u.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=To.prototype,r.add=function(u,B){Ts(this),this.i=null,u=Ui(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(B),this.h+=1,this};function KC(u,B){Ts(u),B=Ui(u,B),u.g.has(B)&&(u.i=null,u.h-=u.g.get(B).length,u.g.delete(B))}function JC(u,B){return Ts(u),B=Ui(u,B),u.g.has(B)}r.forEach=function(u,B){Ts(this),this.g.forEach(function(f,C){f.forEach(function(F){u.call(B,F,C,this)},this)},this)};function zC(u,B){Ts(u);let f=[];if(typeof B=="string")JC(u,B)&&(f=f.concat(u.g.get(Ui(u,B))));else for(u=Array.from(u.g.values()),B=0;B<u.length;B++)f=f.concat(u[B]);return f}r.set=function(u,B){return Ts(this),this.i=null,u=Ui(this,u),JC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[B]),this.h+=1,this},r.get=function(u,B){return u?(u=zC(this,u),u.length>0?String(u[0]):B):B};function WC(u,B,f){KC(u,B),f.length>0&&(u.i=null,u.g.set(Ui(u,B),w(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],B=Array.from(this.g.keys());for(let C=0;C<B.length;C++){var f=B[C];let F=K(f);f=zC(this,f);for(let G=0;G<f.length;G++){let ie=F;f[G]!==""&&(ie+="="+K(f[G])),u.push(ie)}}return this.i=u.join("&")};function QC(u){let B=new To;return B.i=u.i,u.g&&(B.g=new Map(u.g),B.h=u.h),B}function Ui(u,B){return B=String(B),u.j&&(B=B.toLowerCase()),B}function WT(u,B){B&&!u.j&&(Ts(u),u.i=null,u.g.forEach(function(f,C){let F=C.toLowerCase();C!=F&&(KC(this,C),WC(this,F,f))},u)),u.j=B}function QT(u,B){let f=new Is;if(a.Image){let C=new Image;C.onload=h(Ir,f,"TestLoadImage: loaded",!0,B,C),C.onerror=h(Ir,f,"TestLoadImage: error",!1,B,C),C.onabort=h(Ir,f,"TestLoadImage: abort",!1,B,C),C.ontimeout=h(Ir,f,"TestLoadImage: timeout",!1,B,C),a.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=u}else B(!1)}function YT(u,B){let f=new Is,C=new AbortController,F=setTimeout(()=>{C.abort(),Ir(f,"TestPingServer: timeout",!1,B)},1e4);fetch(u,{signal:C.signal}).then(G=>{clearTimeout(F),G.ok?Ir(f,"TestPingServer: ok",!0,B):Ir(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(F),Ir(f,"TestPingServer: error",!1,B)})}function Ir(u,B,f,C,F){try{F&&(F.onload=null,F.onerror=null,F.onabort=null,F.ontimeout=null),C(f)}catch{}}function XT(){this.g=new vn}function wc(u){this.i=u.Sb||null,this.h=u.ab||!1}d(wc,At),wc.prototype.g=function(){return new Ic(this.i,this.h)};function Ic(u,B){it.call(this),this.H=u,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(Ic,it),r=Ic.prototype,r.open=function(u,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=B,this.readyState=1,Ao(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(B.body=u),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,bo(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Ao(this)),this.g&&(this.readyState=3,Ao(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;YC(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function YC(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var B=u.value?u.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!u.done}))&&(this.response=this.responseText+=B)}u.done?bo(this):Ao(this),this.readyState==3&&YC(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,bo(this))},r.Na=function(u){this.g&&(this.response=u,bo(this))},r.ga=function(){this.g&&bo(this)};function bo(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Ao(u)}r.setRequestHeader=function(u,B){this.A.append(u,B)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=B.next();return u.join(`\r
`)};function Ao(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Ic.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function XC(u){let B="";return fs(u,function(f,C){B+=C,B+=":",B+=f,B+=`\r
`}),B}function FB(u,B,f){e:{for(C in f){var C=!1;break e}C=!0}C||(f=XC(f),typeof u=="string"?f!=null&&K(f):Ke(u,B,f))}function We(u){it.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(We,it);var ZT=/^https?$/i,eb=["POST","PUT"];r=We.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,B,f,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);B=B?B.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():_e.g(),this.g.onreadystatechange=g(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(u),!0),this.B=!1}catch(G){ZC(this,G);return}if(u=f||"",f=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var F in C)f.set(F,C[F]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(let G of C.keys())f.set(G,C.get(G));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(f.keys()).find(G=>G.toLowerCase()=="content-type"),F=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(eb,B,void 0)>=0)||C||F||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[G,ie]of f)this.g.setRequestHeader(G,ie);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(G){ZC(this,G)}};function ZC(u,B){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=B,u.o=5,eE(u),Dc(u)}function eE(u){u.A||(u.A=!0,yt(u,"complete"),yt(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,yt(this,"complete"),yt(this,"abort"),Dc(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Dc(this,!0)),We.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?tE(this):this.Xa())},r.Xa=function(){tE(this)};function tE(u){if(u.h&&typeof i<"u"){if(u.v&&Dr(u)==4)setTimeout(u.Ca.bind(u),0);else if(yt(u,"readystatechange"),Dr(u)==4){u.h=!1;try{let G=u.ca();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var C;if(C=G===0){let ie=String(u.D).match(qC)[1]||null;!ie&&a.self&&a.self.location&&(ie=a.self.location.protocol.slice(0,-1)),C=!ZT.test(ie?ie.toLowerCase():"")}f=C}if(f)yt(u,"complete"),yt(u,"success");else{u.o=6;try{var F=Dr(u)>2?u.g.statusText:""}catch{F=""}u.l=F+" ["+u.ca()+"]",eE(u)}}finally{Dc(u)}}}}function Dc(u,B){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,B||yt(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function Dr(u){return u.g?u.g.readyState:0}r.ca=function(){try{return Dr(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var B=this.g.responseText;return u&&B.indexOf(u)==0&&(B=B.substring(u.length)),Es(B)}};function nE(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function tb(u){let B={};u=(u.g&&Dr(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<u.length;C++){if(T(u[C]))continue;var f=ye(u[C]);let F=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let G=B[F]||[];B[F]=G,G.push(f)}ps(B,function(C){return C.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function vo(u,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||B}function rE(u){this.za=0,this.i=[],this.j=new Is,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=vo("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=vo("baseRetryDelayMs",5e3,u),this.Za=vo("retryDelaySeedMs",1e4,u),this.Ta=vo("forwardChannelMaxRetries",2,u),this.va=vo("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new VC(u&&u.concurrentRequestLimit),this.Ba=new XT,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=rE.prototype,r.ka=8,r.I=1,r.connect=function(u,B,f,C){at(0),this.W=u,this.H=B||{},f&&C!==void 0&&(this.H.OSID=f,this.H.OAID=C),this.F=this.X,this.J=BE(this,null,this.W),bc(this)};function MB(u){if(sE(u),u.I==3){var B=u.V++,f=Sn(u.J);if(Ke(f,"SID",u.M),Ke(f,"RID",B),Ke(f,"TYPE","terminate"),So(u,f),B=new Ce(u,u.j,B),B.M=2,B.A=yc(Sn(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=dE(B.j,null),B.g.ea(B.A)),B.F=Date.now(),_c(B)}hE(u)}function Tc(u){u.g&&(GB(u),u.g.cancel(),u.g=null)}function sE(u){Tc(u),u.v&&(a.clearTimeout(u.v),u.v=null),Ac(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function bc(u){if(!GC(u.h)&&!u.m){u.m=!0;var B=u.Ea;we||A(),fe||(we(),fe=!0),R.add(B,u),u.D=0}}function nb(u,B){return UC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=B.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=ws(l(u.Ea,u,B),lE(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let F=new Ce(this,this.j,u),G=this.o;if(this.U&&(G?(G=uo(G),co(G,this.U)):G=this.U),this.u!==null||this.R||(F.J=G,G=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var C=this.i[f];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(B+=C,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=aE(this,F,B),f=Sn(this.J),Ke(f,"RID",u),Ke(f,"CVER",22),this.G&&Ke(f,"X-HTTP-Session-Id",this.G),So(this,f),G&&(this.R?B="headers="+K(XC(G))+"&"+B:this.u&&FB(f,this.u,G)),xB(this.h,F),this.Ra&&Ke(f,"TYPE","init"),this.S?(Ke(f,"$req",B),Ke(f,"SID","null"),F.U=!0,PB(F,f,null)):PB(F,f,B),this.I=2}}else this.I==3&&(u?iE(this,u):this.i.length==0||GC(this.h)||iE(this))};function iE(u,B){var f;B?f=B.l:f=u.V++;let C=Sn(u.J);Ke(C,"SID",u.M),Ke(C,"RID",f),Ke(C,"AID",u.K),So(u,C),u.u&&u.o&&FB(C,u.u,u.o),f=new Ce(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),B&&(u.i=B.G.concat(u.i)),B=aE(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),xB(u.h,f),PB(f,C,B)}function So(u,B){u.H&&fs(u.H,function(f,C){Ke(B,C,f)}),u.l&&fs({},function(f,C){Ke(B,C,f)})}function aE(u,B,f){f=Math.min(u.i.length,f);let C=u.l?l(u.l.Ka,u.l,u):null;e:{var F=u.i;let be=-1;for(;;){let ot=["count="+f];be==-1?f>0?(be=F[0].g,ot.push("ofs="+be)):be=0:ot.push("ofs="+be);let Ue=!0;for(let ht=0;ht<f;ht++){var G=F[ht].g;let Rn=F[ht].map;if(G-=be,G<0)be=Math.max(0,F[ht].g-100),Ue=!1;else try{G="req"+G+"_"||"";try{var ie=Rn instanceof Map?Rn:Object.entries(Rn);for(let[As,Tr]of ie){let br=Tr;o(Tr)&&(br=_r(Tr)),ot.push(G+As+"="+encodeURIComponent(br))}}catch(As){throw ot.push(G+"type="+encodeURIComponent("_badmap")),As}}catch{C&&C(Rn)}}if(Ue){ie=ot.join("&");break e}}ie=void 0}return u=u.i.splice(0,f),B.G=u,ie}function oE(u){if(!u.g&&!u.v){u.Y=1;var B=u.Da;we||A(),fe||(we(),fe=!0),R.add(B,u),u.A=0}}function VB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=ws(l(u.Da,u),lE(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,uE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=ws(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,at(10),Tc(this),uE(this))};function GB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function uE(u){u.g=new Ce(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var B=Sn(u.na);Ke(B,"RID","rpc"),Ke(B,"SID",u.M),Ke(B,"AID",u.K),Ke(B,"CI",u.F?"0":"1"),!u.F&&u.ia&&Ke(B,"TO",u.ia),Ke(B,"TYPE","xmlhttp"),So(u,B),u.u&&u.o&&FB(B,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=yc(Sn(B)),f.u=null,f.R=!0,LC(f,u)}r.Va=function(){this.C!=null&&(this.C=null,Tc(this),VB(this),at(19))};function Ac(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function cE(u,B){var f=null;if(u.g==B){Ac(u),GB(u),u.g=null;var C=2}else if(OB(u.h,B))f=B.G,HC(u.h,B),C=1;else return;if(u.I!=0){if(B.o)if(C==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var F=u.D;C=ys(),yt(C,new Eo(C,f)),bc(u)}else oE(u);else if(F=B.m,F==3||F==0&&B.X>0||!(C==1&&nb(u,B)||C==2&&VB(u)))switch(f&&f.length>0&&(B=u.h,B.i=B.i.concat(f)),F){case 1:bs(u,5);break;case 4:bs(u,10);break;case 3:bs(u,6);break;default:bs(u,2)}}}function lE(u,B){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*B}function bs(u,B){if(u.j.info("Error code "+B),B==2){var f=l(u.bb,u),C=u.Ua;let F=!C;C=new wr(C||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||yo(C,"https"),yc(C),F?QT(C.toString(),f):YT(C.toString(),f)}else at(2);u.I=0,u.l&&u.l.pa(B),hE(u),sE(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),at(2)):(this.j.info("Failed to ping google.com"),at(1))};function hE(u){if(u.I=0,u.ja=[],u.l){let B=jC(u.h);(B.length!=0||u.i.length!=0)&&(p(u.ja,B),p(u.ja,u.i),u.h.i.length=0,w(u.i),u.i.length=0),u.l.oa()}}function BE(u,B,f){var C=f instanceof wr?Sn(f):new wr(f);if(C.g!="")B&&(C.g=B+"."+C.g),wo(C,C.u);else{var F=a.location;C=F.protocol,B=B?B+"."+F.hostname:F.hostname,F=+F.port;let G=new wr(null);C&&yo(G,C),B&&(G.g=B),F&&wo(G,F),f&&(G.h=f),C=G}return f=u.G,B=u.wa,f&&B&&Ke(C,f,B),Ke(C,"VER",u.ka),So(u,C),C}function dE(u,B,f){if(B&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=u.Aa&&!u.ma?new We(new wc({ab:f})):new We(u.ma),B.Fa(u.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function fE(){}r=fE.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function vc(){}vc.prototype.g=function(u,B){return new Wt(u,B)};function Wt(u,B){it.call(this),this.g=new rE(B),this.l=u,this.h=B&&B.messageUrlParams||null,u=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(u?u["X-WebChannel-Content-Type"]=B.messageContentType:u={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(u?u["X-WebChannel-Client-Profile"]=B.sa:u={"X-WebChannel-Client-Profile":B.sa}),this.g.U=u,(u=B&&B.Qb)&&!T(u)&&(this.g.u=u),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!T(B)&&(this.g.G=B,u=this.h,u!==null&&B in u&&(u=this.h,B in u&&delete u[B])),this.j=new Hi(this)}d(Wt,it),Wt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Wt.prototype.close=function(){MB(this.g)},Wt.prototype.o=function(u){var B=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=_r(u),u=f);B.i.push(new HT(B.Ya++,u)),B.I==3&&bc(B)},Wt.prototype.N=function(){this.g.l=null,delete this.j,MB(this.g),delete this.g,Wt.Z.N.call(this)};function pE(u){Ft.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var B=u.__sm__;if(B){e:{for(let f in B){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,B=B!==null&&u in B?B[u]:void 0),this.data=B}else this.data=u}d(pE,Ft);function gE(){ge.call(this),this.status=1}d(gE,ge);function Hi(u){this.g=u}d(Hi,fE),Hi.prototype.ra=function(){yt(this.g,"a")},Hi.prototype.qa=function(u){yt(this.g,new pE(u))},Hi.prototype.pa=function(u){yt(this.g,new gE)},Hi.prototype.oa=function(){yt(this.g,"b")},vc.prototype.createWebChannel=vc.prototype.g,Wt.prototype.send=Wt.prototype.o,Wt.prototype.open=Wt.prototype.m,Wt.prototype.close=Wt.prototype.close,Zd=tr.createWebChannelTransport=function(){return new vc},Xd=tr.getStatEventTarget=function(){return ys()},Yd=tr.Event=mn,ml=tr.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},U.NO_ERROR=0,U.TIMEOUT=8,U.HTTP_ERROR=6,Zo=tr.ErrorCode=U,X.COMPLETE="complete",Qd=tr.EventType=X,De.EventType=_s,_s.OPEN="a",_s.CLOSE="b",_s.ERROR="c",_s.MESSAGE="d",it.prototype.listen=it.prototype.J,Xi=tr.WebChannel=De,Ev=tr.FetchXmlHttpFactory=wc,We.prototype.listenOnce=We.prototype.K,We.prototype.getLastError=We.prototype.Ha,We.prototype.getLastErrorCode=We.prototype.ya,We.prototype.getStatus=We.prototype.ca,We.prototype.getResponseJson=We.prototype.La,We.prototype.getResponseText=We.prototype.la,We.prototype.send=We.prototype.ea,We.prototype.setWithCredentials=We.prototype.Fa,Wd=tr.XhrIo=We}).apply(typeof gl<"u"?gl:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var q=class Gs{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Gs.CLASS_NL|Gs.DOT_NL;static PERL=Gs.CLASS_NL|Gs.ONE_LINE|Gs.PERL_X|Gs.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},wt={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ru=128,af=new Int32Array(ru),of=new Int32Array(ru),Cl=65535;for(let r=0;r<ru;r++)r>=97&&r<=122?af[r]=r-32:af[r]=r,r>=65&&r<=90?of[r]=r+32:of[r]=r;var $=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<ru)return af[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>Cl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>Cl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<ru)return of[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>Cl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>Cl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},y=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},_v="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",Ny=new Uint8Array(256);for(let r=0;r<64;r++)Ny[_v.charCodeAt(r)]=r;var ky=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=Ny[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},D=(r,e)=>{let t=ky(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},yv=r=>{let e=ky(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},El=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Mt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=yv("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new y(D("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new El({C:()=>new y(D("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new y(D("AfgDgB",!0)),Cf:()=>new y(D("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new y(D("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new y(D("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new y(D("gg2B--B",!0)),L:()=>new y(D("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new y(D("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new y(D("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new y(D("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new y(D("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new y(D("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new y(D("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new y(D("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new y(D("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new y(D("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new y(D("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new y(D("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new y(D("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new y(D("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new y(D("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new y(D("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new y(D("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new y(D("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new y(D("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new y(D("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new y(D("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new y(D("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new y(D("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new y(D("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new y(D("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new y(D("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new y(D("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new y(D("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new y(D("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new y(D("ohIA",!0)),Zp:()=>new y(D("phIA",!0)),Zs:()=>new y(D("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new y(D("wBJIFbF",!0)),Alphabetic:()=>new y(D("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new y(D("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new y(D("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new y(D("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new y(D("7-8DE",!0)),Emoji_Modifier_Base:()=>new y(D("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new y(D("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new y(D("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new y(D("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new y(D("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new y(D("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new y(D("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new y(D("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new y(D("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new y(D("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new El({Adlam:()=>new y(D("go6DrCFJFB",!0)),Ahom:()=>new y(D("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new y(D("ggxCmS",!0)),Arabic:()=>new y(D("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new y(D("xpBlBDxBDCks9BE",!0)),Avestan:()=>new y(D("g4iC1BEG",!0)),Balinese:()=>new y(D("g4GsCCxB",!0)),Bamum:()=>new y(D("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new y(D("w26CdDF",!0)),Batak:()=>new y(D("g+GzBJD",!0)),Bengali:()=>new y(D("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new y(D("g17CYDY",!0)),Bhaiksuki:()=>new y(D("ggnCICsBCNLc",!0)),Bopomofo:()=>new y(D("qXB6wLqBxDf",!0)),Brahmi:()=>new y(D("ggkCtCFjBKA",!0)),Braille:()=>new y(D("ggK-H",!0)),Buginese:()=>new y(D("gwGbDB",!0)),Buhid:()=>new y(D("g6FT",!0)),Canadian_Aboriginal:()=>new y(D("ggF-TxRlC7tgCP",!0)),Carian:()=>new y(D("g1gCwB",!0)),Caucasian_Albanian:()=>new y(D("wphCzBMA",!0)),Chakma:()=>new y(D("gokC0BCR",!0)),Cham:()=>new y(D("gwqB2BKNDJDD",!0)),Cherokee:()=>new y(D("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new y(D("w9jCb",!0)),Common:()=>new y(D("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new y(D("ifNxkKzDGG",!0)),Cuneiform:()=>new y(D("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new y(D("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new y(D("w8rCiD",!0)),Cyrillic:()=>new y(D("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new y(D("gghCvC",!0)),Devanagari:()=>new y(D("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new y(D("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new y(D("ggmC7B",!0)),Duployan:()=>new y(D("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new y(D("ggsC1iBL68D",!0)),Elbasan:()=>new y(D("gohCnB",!0)),Elymaic:()=>new y(D("g-jCW",!0)),Ethiopic:()=>new y(D("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new y(D("gqjClBEcJB",!0)),Georgian:()=>new y(D("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new y(D("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new y(D("w5gCa",!0)),Grantha:()=>new y(D("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new y(D("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new y(D("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new y(D("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new y(D("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new y(D("go4C5B",!0)),Han:()=>new y(D("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new y(D("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new y(D("gojCnBJJ",!0)),Hanunoo:()=>new y(D("g5FU",!0)),Hatran:()=>new y(D("gniCSCBGE",!0)),Hebrew:()=>new y(D("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new y(D("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new y(D("giiCVCI",!0)),Inherited:()=>new y(D("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new y(D("g7iCSGH",!0)),Inscriptional_Parthian:()=>new y(D("g6iCVDH",!0)),Javanese:()=>new y(D("gsqBtCDJFB",!0)),Kaithi:()=>new y(D("gkkCiCLA",!0)),Kannada:()=>new y(D("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new y(D("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new y(D("g4nCQCoBEc",!0)),Kayah_Li:()=>new y(D("goqBtBCA",!0)),Kharoshthi:()=>new y(D("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new y(D("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new y(D("g8F9CDJHJnPf",!0)),Khojki:()=>new y(D("gwkCRCuB",!0)),Khudawadi:()=>new y(D("w1kC6BGJ",!0)),Kirat_Rai:()=>new y(D("gq7C5B",!0)),Lao:()=>new y(D("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new y(D("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new y(D("ggH3BEOEC",!0)),Limbu:()=>new y(D("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new y(D("gwhC2JKVLH",!0)),Linear_B:()=>new y(D("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new y(D("wmpBvBx1eA",!0)),Lycian:()=>new y(D("g0gCc",!0)),Lydian:()=>new y(D("gpiCZGA",!0)),Mahajani:()=>new y(D("wqkCmB",!0)),Makasar:()=>new y(D("g3nCY",!0)),Malayalam:()=>new y(D("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new y(D("giCbDA",!0)),Manichaean:()=>new y(D("g2iCmBFL",!0)),Marchen:()=>new y(D("wjnCfDVCN",!0)),Masaram_Gondi:()=>new y(D("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new y(D("gy7C6C",!0)),Meetei_Mayek:()=>new y(D("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new y(D("gg6DkGDP",!0)),Meroitic_Cursive:()=>new y(D("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new y(D("gsiCf",!0)),Miao:()=>new y(D("g47CqCF4BIQ",!0)),Modi:()=>new y(D("gwlCkCMJ",!0)),Mongolian:()=>new y(D("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new y(D("gy6CeCJFB",!0)),Multani:()=>new y(D("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new y(D("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new y(D("gkiCeJI",!0)),Nag_Mundari:()=>new y(D("wm5DpB",!0)),Nandinagari:()=>new y(D("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new y(D("gsGrBFZHKEB",!0)),Newa:()=>new y(D("gglC7CCE",!0)),Nko:()=>new y(D("g+B6BDC",!0)),Nushu:()=>new y(D("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new y(D("go4DsBENDJFB",!0)),Ogham:()=>new y(D("g0Fc",!0)),Ol_Chiki:()=>new y(D("wiHvB",!0)),Ol_Onal:()=>new y(D("wu5DqBFA",!0)),Old_Hungarian:()=>new y(D("gkjCyBOyBIF",!0)),Old_Italic:()=>new y(D("g4gCjBKC",!0)),Old_North_Arabian:()=>new y(D("g0iCf",!0)),Old_Permic:()=>new y(D("w6gCqB",!0)),Old_Persian:()=>new y(D("g9gCjBFN",!0)),Old_Sogdian:()=>new y(D("g4jCnB",!0)),Old_South_Arabian:()=>new y(D("gziCf",!0)),Old_Turkic:()=>new y(D("ggjCoC",!0)),Old_Uyghur:()=>new y(D("w7jCZ",!0)),Oriya:()=>new y(D("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new y(D("wlhCjBFjB",!0)),Osmanya:()=>new y(D("gkhCdDJ",!0)),Pahawh_Hmong:()=>new y(D("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new y(D("gjiCf",!0)),Pau_Cin_Hau:()=>new y(D("g2mC4B",!0)),Phags_Pa:()=>new y(D("giqB3B",!0)),Phoenician:()=>new y(D("goiCbEA",!0)),Psalter_Pahlavi:()=>new y(D("g8iCRIDNG",!0)),Rejang:()=>new y(D("wpqBjBMA",!0)),Runic:()=>new y(D("g1FqCEK",!0)),Samaritan:()=>new y(D("ggCtBDO",!0)),Saurashtra:()=>new y(D("gkqBlCJL",!0)),Sharada:()=>new y(D("gskC-ChsCH",!0)),Shavian:()=>new y(D("wihCvB",!0)),Siddham:()=>new y(D("gslC1BDlB",!0)),Sidetic:()=>new y(D("gqiCZ",!0)),SignWriting:()=>new y(D("gg2DrUQECO",!0)),Sinhala:()=>new y(D("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new y(D("w5jCpB",!0)),Sora_Sompeng:()=>new y(D("wmkCYIJ",!0)),Soyombo:()=>new y(D("wymCyC",!0)),Sundanese:()=>new y(D("g8G-BhIH",!0)),Sunuwar:()=>new y(D("g+mChBPJ",!0)),Syloti_Nagri:()=>new y(D("ggqBsB",!0)),Syriac:()=>new y(D("g4BNC7BDCxIK",!0)),Tagalog:()=>new y(D("g4FVKA",!0)),Tagbanwa:()=>new y(D("g7FMCCCB",!0)),Tai_Le:()=>new y(D("wqGdDE",!0)),Tai_Tham:()=>new y(D("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new y(D("g0qBiCZE",!0)),Tai_Yo:()=>new y(D("g25DeCVJB",!0)),Takri:()=>new y(D("g0lC5BHJ",!0)),Tamil:()=>new y(D("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new y(D("wz6CuCCJ",!0)),Tangut:()=>new y(D("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new y(D("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new y(D("g8BxB",!0)),Thai:()=>new y(D("hwD5BGb",!0)),Tibetan:()=>new y(D("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new y(D("wpL3BIBPA",!0)),Tirhuta:()=>new y(D("gklCnCJJ",!0)),Todhri:()=>new y(D("guhCzB",!0)),Tolong_Siki:()=>new y(D("wtnCrBFJ",!0)),Toto:()=>new y(D("w04De",!0)),Tulu_Tigalari:()=>new y(D("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new y(D("g8gCdCA",!0)),Unknown:()=>new y(D("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new y(D("gopBrJ",!0)),Vithkuqi:()=>new y(D("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new y(D("g24D5BGA",!0)),Warang_Citi:()=>new y(D("glmCyCNA",!0)),Yezidi:()=>new y(D("g0jCpBCCDB",!0)),Yi:()=>new y(D("ggoBskBE2B",!0)),Zanabazar_Square:()=>new y(D("gwmCnC",!0))});static FOLD_CATEGORIES=new El({L:()=>new y(D("laA",!0)),LC:()=>new y(D("laA",!0)),Ll:()=>new y(D("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new y(D("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new y(D("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new y(D("5cgBgBlgHAB",!1)),Mn:()=>new y(D("5cgBgBlgHAB",!1)),Emoji:()=>new y(D("8mJA",!0)),Extended_Pictographic:()=>new y(D("8mJA",!0)),Lowercase:()=>new y(D("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new y(D("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new y(D("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new El({Common:()=>new y(D("8cgBgB",!1)),Greek:()=>new y(D("1FwUwU",!1)),Inherited:()=>new y(D("5cgBgBlgHAB",!1))})},ef=null,ae=class ft{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===ft.RUNE_ERROR||e>=ft.MIN_HIGH_SURROGATE&&e<=ft.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=ft.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&ft.is32(e,t)}static isPrint(e){return e<=ft.MAX_LATIN1?e>=32&&e<ft.MAX_ASCII||e>=161&&e!==173:ft.is(Mt.Print,e)}static simpleFold(e){if(Mt.CASE_ORBIT.has(e))return Mt.CASE_ORBIT.get(e);if(e<=ft.MAX_ASCII){let t=$.toLowerCase(e);return t!==e?t:$.toUpperCase(e)}return e}static foldOrbits(){if(ef===null){let e=Array.from(Mt.CASE_ORBIT.keys());for(let i=0;i<=ft.MAX_ASCII;i++)Mt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>ft.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=ft.simpleFold(t[i]);a!==t[i];a=ft.simpleFold(a))s.push(a)}n[t.length]=s.length,ef={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return ef}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=ft.MAX_ASCII&&t<=ft.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=ft.simpleFold(e);n!==e;n=ft.simpleFold(n))if(n===t)return!0;return!1}},su=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},ke=class extends su{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},tu=class extends su{constructor(r){super(r),this.name="RE2JSCompileException"}},qt=class extends su{constructor(r){super(r),this.name="RE2JSGroupException"}},Oy=class extends su{constructor(r){super(r),this.name="RE2JSFlagsException"}},Tl=class extends su{constructor(r){super(r),this.name="RE2JSInternalException"}},Bf=256,xy=new Uint8Array(Bf);for(let r=0;r<Bf;r++)xy[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var tf=null,nf=null,W=class Ne{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:Ne.typeName(e)}static checkPattern(e){if(!Ne.isString(e))throw new TypeError(`The pattern must be a string, not ${Ne.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(Ne.checkInput(e),!Ne.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!Ne.isString(e)&&!Ne.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Ne.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;Ne.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:Ne.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${Ne.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>Ne.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${Ne.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!Ne.isString(e))throw new TypeError(`${t} must be a string, not ${Ne.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!Ne.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${Ne.typeName(e)}`)}static checkFlags(e){let t=wt.MULTILINE|wt.DOTALL|wt.CASE_INSENSITIVE|wt.DISABLE_UNICODE_GROUPS|wt.LONGEST_MATCH|wt.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new Oy("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return $.CODES[0]<=e&&e<=$.CODES[9]||$.CODES.a<=e&&e<=$.CODES.z||$.CODES.A<=e&&e<=$.CODES.Z}static unhex(e){return $.CODES[0]<=e&&e<=$.CODES[9]?e-$.CODES[0]:$.CODES.a<=e&&e<=$.CODES.f?e-$.CODES.a+10:$.CODES.A<=e&&e<=$.CODES.F?e-$.CODES.A+10:-1}static escapeRune(e){let t="";if(ae.isPrint(e))Ne.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case $.CODES['"']:t+='\\"';break;case $.CODES["\\"]:t+="\\\\";break;case $.CODES["	"]:t+="\\t";break;case $.CODES[`
`]:t+="\\n";break;case $.CODES["\r"]:t+="\\r";break;case $.CODES["\b"]:t+="\\b";break;case $.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>ae.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Bf?xy[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Ne.EMPTY_BEGIN_TEXT|Ne.EMPTY_BEGIN_LINE),e===10&&(n|=Ne.EMPTY_BEGIN_LINE),t<0&&(n|=Ne.EMPTY_END_TEXT|Ne.EMPTY_END_LINE),t===10&&(n|=Ne.EMPTY_END_LINE),Ne.isWordRune(e)!==Ne.isWordRune(t)?n|=Ne.EMPTY_WORD_BOUNDARY:n|=Ne.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return Ne.checkString(e,"The text to quote"),Ne.toText(e).split("").map(t=>Ne.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>ae.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return tf||(tf=new TextEncoder),tf.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===ae.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===ae.MIN_LOW_SURROGATE?(i=ae.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){nf||(nf=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return nf.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-ae.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(ae.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(ae.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},Ly=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},$s=class uf{static Encoding=Ly(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===uf.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===uf.Encoding.UTF_16}},ty=class extends $s{constructor(r=null){super(),this.given=r,this.bytes=W.toBytes(r),this.bytes!==null&&W.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return $s.Encoding.UTF_8}asCharSequence(){return W.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},wv=class extends $s{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return $s.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return W.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},qs=class{static utf16(r){return W.checkStringInput(r),new wv(W.toText(r))}static utf8(r){return W.checkInput(r),W.isByteArray(r)?new ty(r):new ty(W.stringToUtf8ByteArray(W.toText(r)))}},Vt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},Iv=class Zi extends Vt{static RUNE_ERROR_STEP=ae.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),W.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return Vt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return Zi.RUNE_ERROR_STEP;if(e+n>this.end)return Zi.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return Zi.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return Zi.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Zi.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:ae.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:ae.RUNE_ERROR}return W.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},Dv=class extends Vt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return Vt.EOF();let e=this.charSequence.charCodeAt(r);if(e<ae.MIN_HIGH_SURROGATE||e>ae.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=ae.MIN_LOW_SURROGATE&&t<=ae.MAX_LOW_SURROGATE?(e-ae.MIN_HIGH_SURROGATE)*1024+(t-ae.MIN_LOW_SURROGATE)+ae.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return W.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},xe=class{static fromUTF8(r,e=0,t=r.length,n=t){return new Iv(W.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return W.checkStringInput(r),r=W.toText(r),t=t??r.length,new Dv(r,e,t,n??t)}},ny=class Fy{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return W.checkString(e,"The text to quote"),e=W.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===$.CODES["\\"]||s===$.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===$.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof $s?this.resetMatcherInput(t):W.isByteArray(t)?this.resetMatcherInput(qs.utf8(t)):this.resetMatcherInput(qs.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=q.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof $s||(W.isByteArray(e)?e=qs.utf8(e):e=qs.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(W.isString(e)){e=W.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new qt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(W.isString(e)){e=W.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new qt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(W.isString(e)){e=W.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new qt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new qt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new qt(`Group index out of bounds: ${W.describe(e)}`);if(!this.hasMatch)throw new qt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new qt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,q.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,q.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new qt(`start index out of bounds: ${W.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?xe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):xe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,q.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?W.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(W.checkString(e,"The replacement"),e=W.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===$.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new qt("character to be escaped is missing");n=i,i++;continue}if(a===$.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new qt("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if($.CODES[0]<=o&&o<=$.CODES[9]){let c=o-$.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<$.CODES[0]||d>$.CODES[9]||c*10+d-$.CODES[0]>this.patternGroupCount)break;c=c*10+d-$.CODES[0]}if(c>this.patternGroupCount)throw new qt(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(o===$.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==$.CODES["}"];)c++;if(c>=s)throw new qt("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new qt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===$.CODES.$)s+="$",i+=2;else if(c===$.CODES["&"])s+=this.group(0),i+=2;else if(c===$.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===$.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let g=this.group(h);g!==null&&(s+=g)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===$.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){W.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":W.toText(e),o=null;if(i){if(this.groupCount()>=Fy.MAX_REPLACER_ARGS)throw new qt("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},V=class pt{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return pt.RUNE<=e&&e<=pt.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=W.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?ae.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&q.FOLD_CASE)!==0?ae.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case pt.ALT:return`alt -> ${this.out}, ${this.arg}`;case pt.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case pt.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case pt.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case pt.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case pt.FAIL:return"fail";case pt.NOP:return`nop -> ${this.out}`;case pt.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case pt.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case pt.RUNE:return this.runes===null?"rune <null>":["rune ",pt.escapeRunes(this.runes),(this.arg&q.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case pt.RUNE1:return`rune1 ${pt.escapeRunes(this.runes)} -> ${this.out}`;case pt.RUNE_ANY:return`any -> ${this.out}`;case pt.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},ry=class My{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,My.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},Tv=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Vy=class cf{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new cf;return t.prog=e.prog,t.re2=e,t.q0=new ry(t.prog.numInst()),t.q1=new ry(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?W.emptyInts():W.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===W.EMPTY_ALL||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,g=this.q1,w=e.step(c),p=w>>3,N=w&7,x=-1,z=0;w!==Vt.EOF()&&(w=e.step(c+N),x=w>>3,z=w&7);let te=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,te):this.spawnLookbehinds(d,c,te));;){if(d.mainThreads===0){if((i&W.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==q.UNANCHORED&&c>o||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&x!==this.re2.prefixRune&&e.canCheckPrefix()){let we=e.index(this.re2,c);if(we<0)break;c+=we,w=e.step(c),p=w>>3,N=w&7,w=e.step(c+N),x=w>>3,z=w&7,te=e.context(c)}}c>=o&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===o||n===q.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,te)));let Y=c+N;if(te=e.context(Y),this.step(d,g,c,Y,p,te,n,c===e.endPos()),N===0||this.ncap===0&&this.matched)break;c+=N,p=x,N=z,p!==-1&&(w=e.step(c+N),x=w>>3,z=w&7);let oe=d;d=g,g=oe}return d.clear(),g.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===W.EMPTY_ALL)return[];if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,g=-1,w=0;l!==Vt.EOF()&&(l=e.step(i+d),g=l>>3,w=l&7);let p=i===0?W.emptyOpContext(-1,h):e.context(i),N=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,p);!(o.mainThreads===0&&((s&W.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&i!==0));){(i===0||n===q.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,p);let x=i+d;p=e.context(x);for(let te=0;te<o.size;te++){let Y=o.densePcs[te],oe=this.prog.inst[Y];if(oe.op!==V.MATCH&&!V.isRuneOp(oe.op))continue;let we=o.threadOf[te]*this.ncap,fe=!1;switch(oe.op){case V.MATCH:if(n===q.ANCHOR_BOTH&&i!==e.endPos())break;N.add(oe.arg);break;case V.RUNE:fe=oe.matchRune(h);break;case V.RUNE1:fe=h===oe.runes[0];break;case V.RUNE_ANY:fe=!0;break;case V.RUNE_ANY_NOT_NL:fe=h!==10;break;default:continue}fe&&this.add(c,oe.out,x,o.denseCaps,we,p)}if(o.clear(),d===0)break;i+=d,h=g,d=w,h!==-1&&(l=e.step(i+d),g=l>>3,w=l&7);let z=o;o=c,c=z}return c.clear(),Array.from(N).sort((x,z)=>x-z)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],g=this.prog.inst[d];if(g.op!==V.MATCH&&!V.isRuneOp(g.op))continue;let w=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[w])continue;let p=!1;switch(g.op){case V.MATCH:if(o===q.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[w+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,w)),l||(e.size=0),this.matched=!0;break;case V.RUNE:p=g.matchRune(i);break;case V.RUNE1:p=i===g.runes[0];break;case V.RUNE_ANY:p=!0;break;case V.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,g.out,s,e.denseCaps,w,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&V.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>cf.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case V.FAIL:t=0;break;case V.ALT:case V.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case V.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case V.NOP:t=d.out;break;case V.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case V.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case V.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case V.MATCH:case V.RUNE:case V.RUNE1:case V.RUNE_ANY:case V.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let g=e.threads*this.ncap;e.threadOf[h]=e.threads++,g+this.ncap>e.denseCaps.length&&e.growCaps(g+this.ncap),this.copyCaps(e.denseCaps,g,s,i)}t=0;break;default:throw new Tl("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},bv=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},sy=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},iy=(r,e,t,n)=>r.flag===t&&sy(r.nfaStates,e)&&sy(r.matchIDs,n),rf=[],eu=-1,_l=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&df.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},df=class gt{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===V.LB_WRITE||s===V.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case V.RUNE:case V.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&q.FOLD_CASE)!==0)for(let a=ae.simpleFold(i.runes[0]);a!==i.runes[0];a=ae.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case V.RUNE_ANY_NOT_NL:t(10,10);break;case V.EMPTY_WIDTH:(i.arg&(W.EMPTY_BEGIN_LINE|W.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(W.EMPTY_WORD_BOUNDARY|W.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(ae.MAX_LATIN1+1);for(let s=0;s<=ae.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=ae.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case V.ALT:case V.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case V.NOP:case V.CAPTURE:s.push(o.out);break;case V.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=bv(e,t,n),i=this.stateCache.get(s);if(i instanceof _l){if(iy(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(iy(i[c],e,t,n))return i[c]}let a=gt.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new _l(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof _l?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:gt.ARRAY_OVERHEAD+gt.ELEMENT_SIZE*t.length;return gt.STATE_OVERHEAD+gt.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof _l?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&gt.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=gt.FLAG_MATCH),i|=s.needflags<<gt.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=gt.TABLE_OVERHEAD+gt.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===q.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===q.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let te=i[t];if(te!==null)return te}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>gt.FLAG_NEED_SHIFT,o=e.flag&gt.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=W.EMPTY_END_LINE,l|=W.EMPTY_BEGIN_LINE),n===eu&&(c|=W.EMPTY_END_LINE|W.EMPTY_END_TEXT);let h=(e.flag&gt.FLAG_LAST_WORD)!==0,d=n!==eu&&W.isWordRune(n);c|=d===h?W.EMPTY_NO_WORD_BOUNDARY:W.EMPTY_WORD_BOUNDARY;let g=e.nfaStates;(c&~o&a)!==0&&(g=this.closure(g,c).pcs);let w=[],p=!1,N=rf;for(let te=0;te<g.length;te++){let Y=this.prog.getInst(g[te]);Y.op===V.MATCH?(p||(p=!0,N=[]),N.push(Y.arg)):n!==eu&&V.isRuneOp(Y.op)&&Y.matchRune(n)&&w.push(Y.out)}N.length>1&&N.sort((te,Y)=>te-Y),s===q.UNANCHORED&&n!==eu&&w.push(this.prog.start);let x=l;p&&(x|=gt.FLAG_MATCH),d&&(x|=gt.FLAG_LAST_WORD);let z=this.makeState(w,x,N);return z===null?null:(i[t]=z,z)}start(e,t){let n=e.context(t),s;if((n&W.EMPTY_BEGIN_TEXT)!==0)s=W.EMPTY_BEGIN_TEXT|W.EMPTY_BEGIN_LINE;else if((n&W.EMPTY_BEGIN_LINE)!==0)s=W.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&W.isWordRune(a>>3);s=(n&W.EMPTY_WORD_BOUNDARY)!==0!==o?gt.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,rf),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,rf),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<gt.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===q.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),g=d>>3,w=d&7;if(w===0)break;let p=g<=ae.MAX_LATIN1?o[g]:this.runeClass(g),N=c&&s.next!==null?s.next[p]:null;if(N===null&&(N=this.stepOrReset(s,p,g,n,h,l),N===null))return null;if(s=N,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=w}return s=this.stepOrReset(s,this.numClasses,eu,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==q.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==q.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},Av=32,vv=500,sf=256,Sv=262144,Rv=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(sf),this.jobArg=new Uint8Array(sf),this.jobPos=new Int32Array(sf),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Av-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==V.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case V.FAIL:break;case V.ALT:if(o){o=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case V.ALT_MATCH:{let d=r.prog.getInst(h.out);if(V.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case V.RUNE:{let d=e.step(c);if(d===Vt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case V.RUNE1:{let d=e.step(c);if(d===Vt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case V.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===Vt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case V.RUNE_ANY:{let d=e.step(c);if(d===Vt.EOF())break;c+=d&7,a=h.out;continue}case V.CAPTURE:if(o){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case V.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case V.NOP:a=h.out;continue;case V.MATCH:{if(s===q.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case V.LB_WRITE:case V.LB_CHECK:throw new Tl("Backtracker cannot evaluate Lookbehind instructions");default:throw new Tl("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},yl=[],wl=class Gy{static shouldBacktrack(e){return e.numInst()<=vv}static maxBitStateLen(e){return Gy.shouldBacktrack(e)?Math.floor(Sv/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===W.EMPTY_ALL||(s===q.ANCHOR_START||s===q.ANCHOR_BOTH)&&n!==0||(a&W.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=yl.length>0?yl.pop():new Rv,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&W.EMPTY_BEGIN_TEXT)!==0||s!==q.UNANCHORED)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let w=t.index(e,n);if(w<0)break;n+=w}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let g=t.step(n);d=g===Vt.EOF()?0:g&7}}if(!l)return yl.push(o),null;let h=i===0?[]:W.toArray(o.matchcap.subarray(0,i));return yl.push(o),h}},ay=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},Pv=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],h=!0,d=-1,g=w=>{let p=w?r:e,N=w?a:o,x=w?t:n;return d>0&&p[N]<=c[d]?!1:(c.push(p[N],p[N+1]),w?a+=2:o+=2,d+=2,l.push(x),!0)};for(;a<s||o<i;)if(o>=i?h=g(!0):a>=s||e[o]<r[a]?h=g(!1):h=g(!0),!h)return null;return{merged:c,next:l}},Nv=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new V(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},kv=r=>{let e=new Nv(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==V.ALT&&n.op!==V.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==V.ALT&&a.op!==V.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==V.ALT&&a.op!==V.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===V.ALT||o.op===V.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},Ov=r=>{let e=new ay(r.inst.length),t=new ay(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=lf.MAX_TABLE_BYTES),o=l=>{let h=r.inst[l];switch(h.op){case V.ALT:case V.ALT_MATCH:{let d=s[h.out],g=s[h.arg];if(d&&g)return!1;if(g){let x=h.out;h.out=h.arg,h.arg=x;let z=d;d=g,g=z}d&&(s[l]=!0,h.op=V.ALT_MATCH);let w=n[h.out]||[],p=n[h.arg]||[];if(!a(w.length+p.length))return!1;let N=Pv(w,p,h.out,h.arg);if(!N)return!1;n[l]=new Int32Array(N.merged),h.next=new Uint32Array(N.next);break}case V.CAPTURE:case V.EMPTY_WIDTH:case V.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case V.MATCH:case V.FAIL:s[l]=h.op===V.MATCH;break;case V.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&q.FOLD_CASE)!==0){let g=h.runes[0];d.push(g,g);for(let w=ae.simpleFold(g);w!==g;w=ae.simpleFold(w))d.push(w,w);if(d.sort((w,p)=>w-p),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let g=0;g<h.runes.length;g++)d.push(h.runes[g])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=V.RUNE;break}case V.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&q.FOLD_CASE)!==0){let g=h.runes[0];d.push(g,g);for(let w=ae.simpleFold(g);w!==g;w=ae.simpleFold(w))d.push(w,w);d.sort((w,p)=>w-p)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=V.RUNE;break}case V.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,ae.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case V.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,ae.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let g=h.length-1,w=h[g],p=r.inst[w];if(d[g]===0){if(t.contains(w)){h.pop(),d.pop();continue}t.insert(w)}let N=0;switch(p.op){case V.ALT:case V.ALT_MATCH:N=2;break;case V.CAPTURE:case V.EMPTY_WIDTH:case V.NOP:N=1}if(d[g]<N){h.push(d[g]===0?p.out:p.arg),d[g]++,d.push(0);continue}if(h.pop(),d.pop(),!o(w))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},xv=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case V.ALT:case V.ALT_MATCH:case V.RUNE:break;case V.CAPTURE:case V.EMPTY_WIDTH:case V.NOP:case V.MATCH:case V.FAIL:r.inst[t].next=null;break;case V.RUNE1:case V.RUNE_ANY:case V.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},lf=class hf{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=hf.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==V.EMPTY_WIDTH||(t.arg&W.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===V.ALT||e.inst[i].op===V.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case V.ALT:case V.ALT_MATCH:if(o===V.MATCH||e.inst[a.arg].op===V.MATCH)return null;break;case V.EMPTY_WIDTH:if(o===V.MATCH){if((a.arg&W.EMPTY_END_TEXT)===W.EMPTY_END_TEXT)continue;return null}break;default:if(o===V.MATCH&&n)return null}}let s=kv(e);return s=Ov(s),s!==null&&xv(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===V.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,g=Vt.EOF(),w=-1,p=0;l!==Vt.EOF()&&(g=t.step(n+d),g!==Vt.EOF()&&(w=g>>3,p=g&7));let N=t.context(n),x=a.start,z;for(;;){switch(z=a.inst[x],x=z.out,z.op){case V.MATCH:return s===q.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:W.toArray(o));case V.RUNE:if(!z.matchRune(h))return null;break;case V.RUNE1:if(h!==z.runes[0])return null;break;case V.RUNE_ANY:break;case V.RUNE_ANY_NOT_NL:if(h===10)return null;break;case V.ALT:case V.ALT_MATCH:x=hf.next(z,h);continue;case V.FAIL:return null;case V.NOP:continue;case V.EMPTY_WIDTH:if((z.arg&~N)!==0)return null;continue;case V.CAPTURE:z.arg<o.length&&(o[z.arg]=n);continue;default:throw new Tl("bad inst")}if(d===0)break;n+=d,N=w===-1?t.context(n):W.emptyOpContext(h,w),h=w,d=p,h!==-1&&(g=t.step(n+d),g!==Vt.EOF()?(w=g>>3,p=g&7):(w=-1,p=0))}return c?i===0?[]:W.toArray(o):null}},P=class le{static Op=Ly(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=le.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===$.CODES["-"]?"\\":""}static fromRegexp(e){let t=new le(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=le.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=le.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case le.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case le.Op.EMPTY_MATCH:e+="(?:)";break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:{let t=this.subs[0];switch(t.op>le.Op.CAPTURE||t.op===le.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case le.Op.STAR:e+="*";break;case le.Op.PLUS:e+="+";break;case le.Op.QUEST:e+="?";break;case le.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&q.NON_GREEDY)!==0&&(e+="?");break}case le.Op.CONCAT:for(let t of this.subs)t.op===le.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case le.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case le.Op.LITERAL:(this.flags&q.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=W.escapeRune(t);(this.flags&q.FOLD_CASE)!==0&&(e+=")");break;case le.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case le.Op.ANY_CHAR:e+="(?s:.)";break;case le.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case le.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case le.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==le.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case le.Op.BEGIN_TEXT:e+="\\A";break;case le.Op.END_TEXT:(this.flags&q.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case le.Op.BEGIN_LINE:e+="^";break;case le.Op.END_LINE:e+="$";break;case le.Op.WORD_BOUNDARY:e+="\\b";break;case le.Op.NO_WORD_BOUNDARY:e+="\\B";break;case le.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===ae.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=le.quoteIfHyphen(n),e+=W.escapeRune(n),n!==s&&(e+="-",e+=le.quoteIfHyphen(s),e+=W.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=le.quoteIfHyphen(n),e+=W.escapeRune(n),n!==s&&(e+="-",e+=le.quoteIfHyphen(s),e+=W.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===le.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],o=n[i];if(s[i]<0){if(!le.sameNode(a,o))return!1;s[i]=0}let c=s[i];if(c<le.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(o.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case le.Op.ALTERNATE:case le.Op.CONCAT:return e.subs.length;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:case le.Op.REPEAT:case le.Op.CAPTURE:case le.Op.PLB:case le.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof le)||e.op!==t.op)return!1;switch(e.op){case le.Op.END_TEXT:if((e.flags&q.WAS_DOLLAR)!==(t.flags&q.WAS_DOLLAR))return!1;break;case le.Op.LITERAL:case le.Op.CHAR_CLASS:if((e.flags&q.FOLD_CASE)!==(t.flags&q.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case le.Op.ALTERNATE:case le.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case le.Op.STAR:case le.Op.PLUS:case le.Op.QUEST:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY))return!1;break;case le.Op.REPEAT:if((e.flags&q.NON_GREEDY)!==(t.flags&q.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case le.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case le.Op.PLB:case le.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},ff=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},oy=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let p of r){let N=0;for(let x=0;x<p.length;x++){let z=N*e+p[x],te=t.get(z);te===void 0&&(te=n.length,t.set(z,te),n.push(N),s.push(p[x]),i.push(i[N]+1),a.push(0)),N=te}a[N]=1}let o=n.length,c=new Int32Array(o-1);for(let p=1;p<o;p++)c[p-1]=p;c.sort((p,N)=>n[p]-n[N]||s[p]-s[N]);let l=new Int32Array(o+1);for(let p=1;p<o;p++)l[n[p]+1]++;for(let p=0;p<o;p++)l[p+1]+=l[p];let h=new Int32Array(o-1);for(let p=0;p<c.length;p++)h[p]=s[c[p]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(o);for(let p=0;p<o;p++)d[p]=p;d.sort((p,N)=>i[p]-i[N]);let g=new Int32Array(o),w=Uint8Array.from(a);for(let p=1;p<o;p++){let N=d[p],x=n[N];if(x!==0){let z=g[x],te=this.next(z,s[N]);for(;te<0&&z!==0;)z=g[z],te=this.next(z,s[N]);g[N]=te>=0?te:0}w[N]|=w[g[N]]}this.fail=g,this.match=w,this.maxLength=i.reduce((p,N)=>Math.max(p,N),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},Lv=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},Te=class ea{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===ea.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new oy(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new oy(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case ea.Type.NONE:return!0;case ea.Type.EXACT:return this.occursFrom(e,t,n);case ea.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case ea.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},Fv=class ta{static build(e){if(!e)return new Te(Te.Type.NONE);let t=ff.walk(e,ta.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===Te.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>ta.leaf(e),enter:e=>ta.enter(e),child:(e,t,n)=>ta.child(e,t,n),leave:(e,t)=>ta.leave(e,t)};static leaf(e){if(e.op!==P.Op.LITERAL)return new Te(Te.Type.NONE);if(e.runes.length===0||(e.flags&q.FOLD_CASE)!==0)return new Te(Te.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(ae.isUnsearchable(e.runes[s]))return new Te(Te.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new Te(Te.Type.EXACT);return n.str=t,n.bytes=W.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case P.Op.CAPTURE:case P.Op.PLUS:return{result:void 0,subs:null,sub:null};case P.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new Te(Te.Type.NONE)};case P.Op.CONCAT:return{result:void 0,pf:new Te(Te.Type.AND),subs:[]};case P.Op.ALTERNATE:return{result:void 0,pf:new Te(Te.Type.OR),subs:[]};default:return{result:new Te(Te.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===Te.Type.AND){if(n.type===Te.Type.NONE)return;if(n.type===Te.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===Te.Type.NONE){t.result=new Te(Te.Type.NONE);return}if(n.type===Te.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===Te.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===Te.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>Te.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new Te(Te.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new Te(Te.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==Te.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>Te.MAX_AC_UNITS?new Te(Te.Type.NONE):(n.allExact=!0,n.cost=1,n):o>Te.MAX_SCANS?new Te(Te.Type.NONE):(n.cost=o,n)}},an=class{constructor(r=0,e=0){this.head=r,this.tail=e}},Mv=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new V(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case V.ALT:case V.ALT_MATCH:e.push(n.out,n.arg);break;case V.MATCH:case V.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===V.NOP||e.op===V.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!V.isRuneOp(e.op)||e.runes.length!==1)return[e.op===V.MATCH,r];for(;V.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&q.FOLD_CASE)===0&&!ae.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===V.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case V.EMPTY_WIDTH:r|=t.arg;break;case V.FAIL:return-1;case V.CAPTURE:case V.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new an(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},Re=class{constructor(r,e){this.sign=r,this.cls=e}},uy=[48,57],cy=[9,10,12,13,32,32],ly=[48,57,65,90,95,95,97,122],hy=new Map([["\\d",new Re(1,uy)],["\\D",new Re(-1,uy)],["\\s",new Re(1,cy)],["\\S",new Re(-1,cy)],["\\w",new Re(1,ly)],["\\W",new Re(-1,ly)]]),By=[48,57,65,90,97,122],dy=[65,90,97,122],fy=[0,127],py=[9,9,32,32],gy=[0,31,127,127],my=[48,57],Cy=[33,126],Ey=[97,122],_y=[32,126],yy=[33,47,58,64,91,96,123,126],wy=[9,13,32,32],Iy=[65,90],Dy=[48,57,65,90,95,95,97,122],Ty=[48,57,65,70,97,102],by=new Map([["[:alnum:]",new Re(1,By)],["[:^alnum:]",new Re(-1,By)],["[:alpha:]",new Re(1,dy)],["[:^alpha:]",new Re(-1,dy)],["[:ascii:]",new Re(1,fy)],["[:^ascii:]",new Re(-1,fy)],["[:blank:]",new Re(1,py)],["[:^blank:]",new Re(-1,py)],["[:cntrl:]",new Re(1,gy)],["[:^cntrl:]",new Re(-1,gy)],["[:digit:]",new Re(1,my)],["[:^digit:]",new Re(-1,my)],["[:graph:]",new Re(1,Cy)],["[:^graph:]",new Re(-1,Cy)],["[:lower:]",new Re(1,Ey)],["[:^lower:]",new Re(-1,Ey)],["[:print:]",new Re(1,_y)],["[:^print:]",new Re(-1,_y)],["[:punct:]",new Re(1,yy)],["[:^punct:]",new Re(-1,yy)],["[:space:]",new Re(1,wy)],["[:^space:]",new Re(-1,wy)],["[:upper:]",new Re(1,Iy)],["[:^upper:]",new Re(-1,Iy)],["[:word:]",new Re(1,Dy)],["[:^word:]",new Re(-1,Dy)],["[:xdigit:]",new Re(1,Ty)],["[:^xdigit:]",new Re(-1,Ty)]]),Ay=new WeakMap,Pr=class Us{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=W.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=Ay.get(e)??Math.max(Us.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),Ay.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Us.isClean(this.r,this.len))return this;Us.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&q.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Us.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=ae.MIN_FOLD&&t>=ae.MAX_FOLD)return this.appendRange(e,t);if(t<ae.MIN_FOLD||e>ae.MAX_FOLD)return this.appendRange(e,t);e<ae.MIN_FOLD&&(this.appendRange(e,ae.MIN_FOLD-1),e=ae.MIN_FOLD),t>ae.MAX_FOLD&&(this.appendRange(ae.MAX_FOLD+1,t),t=ae.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=ae.foldOrbits(),a=0,o=n.length;for(;a<o;){let c=a+o>>>1;n[c]<e?a=c+1:o=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=ae.MAX_RUNE&&this.appendRange(t,ae.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=ae.MAX_RUNE&&this.appendRange(t,ae.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=ae.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=ae.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Us().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Us.charClassToString(this.r,this.len)}},Vv=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=W.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},bl=class ce{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new y(new Uint32Array([0,ae.MAX_RUNE,1]));static ASCII_TABLE=new y(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new y(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:ce.ANY_TABLE,fold:ce.ANY_TABLE,sign:1}:e==="Ascii"?{tab:ce.ASCII_TABLE,fold:ce.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Mt.CATEGORIES.get("Cn"),fold:Mt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Mt.CATEGORIES.get("LC"),fold:Mt.FOLD_CATEGORIES.get("LC"),sign:1}:Mt.CATEGORIES.has(e)?{tab:Mt.CATEGORIES.get(e),fold:Mt.FOLD_CATEGORIES.get(e),sign:1}:Mt.SCRIPTS.has(e)?{tab:Mt.SCRIPTS.get(e),fold:Mt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<ae.MIN_FOLD||e>ae.MAX_FOLD)return e;let t=e,n=e;for(e=ae.simpleFold(e);e!==n;e=ae.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===P.Op.EMPTY_MATCH)return null;if(e.op===P.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===P.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new P(P.Op.LITERAL);return n.flags=t,n.runes=W.stringToRunes(e),n}static parse(e,t){return new ce(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=ce.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=ce.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new ke(ce.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&ae.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==$.CODES._&&!W.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=$.CODES[0]&&e.peek()<=$.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===$.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===P.Op.LITERAL&&e.runes.length===1||e.op===P.Op.CHAR_CLASS||e.op===P.Op.ANY_CHAR_NOT_NL||e.op===P.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case P.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case P.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case P.Op.ANY_CHAR_NOT_NL:return t!==$.CODES[`
`];case P.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case P.Op.ANY_CHAR:break;case P.Op.ANY_CHAR_NOT_NL:ce.matchRune(t,$.CODES[`
`])&&(e.op=P.Op.ANY_CHAR);break;case P.Op.CHAR_CLASS:{let n=new Pr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===P.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case P.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=P.Op.CHAR_CLASS,e.runes=new Pr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new ke(ce.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case $.CODES[1]:case $.CODES[2]:case $.CODES[3]:case $.CODES[4]:case $.CODES[5]:case $.CODES[6]:case $.CODES[7]:if(!e.more()||e.peek()<$.CODES[0]||e.peek()>$.CODES[7])break;case $.CODES[0]:{let s=n-$.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<$.CODES[0]||e.peek()>$.CODES[7]);i++)s=s*8+e.peek()-$.CODES[0],e.skip(1);return s}case $.CODES.x:{if(!e.more())break;if(n=e.pop(),n===$.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===$.CODES["}"])break;let c=W.unhex(n);if(c<0||(o=o*16+c,o>ae.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=W.unhex(n);if(!e.more())break;n=e.pop();let i=W.unhex(n);if(s<0||i<0)break;return s*16+i}case $.CODES.a:return $.CODES["\x07"];case $.CODES.f:return $.CODES["\f"];case $.CODES.n:return $.CODES[`
`];case $.CODES.r:return $.CODES["\r"];case $.CODES.t:return $.CODES["	"];case $.CODES.v:return $.CODES["\v"];default:if(n<=ae.MAX_ASCII&&!W.isalnum(n))return n}throw new ke(ce.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new ke(ce.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?ce.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===P.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new P(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>ce.MAX_RUNES)throw new ke(ce.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>ce.MAX_SIZE)throw new ke(ce.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===P.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(ce.MAX_SIZE/this.repeats)?this.repeats=ce.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(ce.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let o=0;o<i.length;o++)t.has(i[o])||(n.push(i[o]),a=!0);a||(n.pop(),t.set(s,ce.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case P.Op.LITERAL:n=e.runes.length;break;case P.Op.PLB:case P.Op.NLB:n=4+t.get(e.subs[0]);break;case P.Op.CAPTURE:case P.Op.STAR:n=2+t.get(e.subs[0]);break;case P.Op.PLUS:case P.Op.QUEST:n=1+t.get(e.subs[0]);break;case P.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case P.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case P.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>ce.MAX_HEIGHT)throw new ke(ce.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<ce.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,o=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),o=!0):a<1+l&&(a=1+l)}o||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!P.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===P.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~q.FOLD_CASE))return null;e.op=P.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~q.FOLD_CASE}else if(e.op===P.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&ae.simpleFold(e.runes[0])===e.runes[2]&&ae.simpleFold(e.runes[2])===e.runes[0]||e.op===P.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&ae.simpleFold(e.runes[0])===e.runes[1]&&ae.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|q.FOLD_CASE))return null;e.op=P.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|q.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==P.Op.LITERAL||i.op!==P.Op.LITERAL||(s.flags&q.FOLD_CASE)!==(i.flags&q.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(P.Op.LITERAL);return n.flags=t,(t&q.FOLD_CASE)!==0&&(e=ce.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=ce.MAX_GROUP_DEPTH)throw new ke(ce.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(P.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&q.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=q.NON_GREEDY),a!==-1))throw new ke(ce.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new ke(ce.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(P.isPseudoOp(l.op))throw new ke(ce.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=o,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===P.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new ke(ce.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===P.Op.REPEAT){let o=i.max;if(o===0)continue;if(o<0&&(o=i.min),o>a)return!1;o>0&&(a=Math.trunc(a/o))}for(let o=0;o<i.subs.length;o++)n.push(i.subs[o]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(P.Op.EMPTY_MATCH)):this.repush(this.collapse(e,P.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(P.Op.NO_MATCH)):this.repush(this.collapse(e,P.Op.ALTERNATE))}cleanAlt(e){e.op===P.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!Pr.isClean(e.runes,e.runes.length))&&(e.runes=new Pr(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ae.MAX_RUNE?(e.runes=new Int32Array(0),e.op=P.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===$.CODES[`
`]-1&&e.runes[2]===$.CODES[`
`]+1&&e.runes[3]===ae.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=P.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===P.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===P.Op.CONCAT&&this.size!==null,s=t===P.Op.CONCAT&&this.height!==null,i=0,a=0,o=0;for(let d of e)o+=d.op===t?d.subs.length:1;let c=new Array(o).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let g=0;g<d.subs.length;g++)c[l++]=d.subs[g];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=ce.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=ce.MAX_HEIGHT)throw new ke(ce.ERR_NESTING_DEPTH);let l=this.hoist(s,P.Op.ALTERNATE);n=ce.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=ce.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let o=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(P.Op.CONCAT);c.subs=[n.prefix,o],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===P.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===P.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&q.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let o=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(P.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,o=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,o!==null)return e.i++,o}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=ce.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(ce.isCharClass(e.first)||e.first.op===P.Op.REPEAT&&e.first.min===e.first.max&&ce.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let o=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],o),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&ce.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let o=e[n];e[n]=e[a],e[a]=o;for(let c=n+1;c<i;c++)ce.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===P.Op.EMPTY_MATCH&&e[s+1].op===P.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===P.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===P.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=P.Op.EMPTY_MATCH,e.subs=P.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===P.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=P.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===P.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=P.Op.EMPTY_MATCH,e.subs=P.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(P.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&q.LITERAL)!==0)return ce.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new Vv(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case $.CODES["("]:if((this.flags&q.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&q.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case $.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case $.CODES[")"]:this.parseRightParen(),s.skip(1);break;case $.CODES["^"]:(this.flags&q.ONE_LINE)!==0?this.op(P.Op.BEGIN_TEXT):this.op(P.Op.BEGIN_LINE),s.skip(1);break;case $.CODES.$:(this.flags&q.ONE_LINE)!==0?this.op(P.Op.END_TEXT).flags|=q.WAS_DOLLAR:this.op(P.Op.END_LINE),s.skip(1);break;case $.CODES["."]:(this.flags&q.DOT_NL)!==0?this.op(P.Op.ANY_CHAR):this.op(P.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case $.CODES["["]:this.parseClass(s);break;case $.CODES["*"]:case $.CODES["+"]:case $.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case $.CODES["*"]:a=P.Op.STAR;break;case $.CODES["+"]:a=P.Op.PLUS;break;case $.CODES["?"]:a=P.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case $.CODES["{"]:{let a=s.pos(),o=ce.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&ae.MAX_BMP)<<16>>16,this.repeat(P.Op.REPEAT,t,n,i,s,e);break}case $.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&q.PERL_X)!==0&&s.more())switch(s.pop()){case $.CODES.A:this.op(P.Op.BEGIN_TEXT);break e;case $.CODES.b:this.op(P.Op.WORD_BOUNDARY);break e;case $.CODES.B:this.op(P.Op.NO_WORD_BOUNDARY);break e;case $.CODES.C:throw new ke(ce.ERR_INVALID_ESCAPE,"\\C");case $.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let g=l.codePointAt(d);this.literal(g),d+=W.charCount(g)}break e}case $.CODES.z:this.op(P.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(P.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Pr;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new Pr;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(ce.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new ke(ce.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new ke(ce.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!ce.isValidCaptureName(l))throw new ke(ce.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new ke(ce.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case $.CODES.i:s|=q.FOLD_CASE,a=!0;break;case $.CODES.m:s&=~q.ONE_LINE,a=!0;break;case $.CODES.s:s|=q.DOT_NL,a=!0;break;case $.CODES.U:s|=q.NON_GREEDY,a=!0;break;case $.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case $.CODES[":"]:case $.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===$.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new ke(ce.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(P.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===P.Op.VERTICAL_BAR&&ce.isCharClass(this.stack[e-1])&&ce.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return ce.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===P.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new ke(ce.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==P.Op.LEFT_PAREN)throw new ke(ce.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(ce.hasCapture(e))throw new ke(ce.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=P.Op.PLB:t.op=P.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=P.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&q.PERL_X)===0||!e.more()||e.pop()!==$.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=hy.has(s)?hy.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&q.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=by.has(i)?by.get(i):null;if(a===null)throw new ke(ce.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&q.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&q.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===$.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new ke(ce.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==$.CODES["{"])a=W.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new ke(ce.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===$.CODES["^"]&&(s=0-s,a=a.substring(1));let o=ce.unicodeTable(a);if(o===null)throw new ke(ce.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&q.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new Pr().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(P.Op.CHAR_CLASS);n.flags=this.flags;let s=new Pr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&q.CLASS_NL)===0&&s.appendRange($.CODES[`
`],$.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==$.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&q.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new ke(ce.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=ce.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=ce.parseClassChar(e,t),l<c)throw new ke(ce.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&q.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},Gv=new Int32Array([0,$.CODES[`
`]-1,$.CODES[`
`]+1,ae.MAX_RUNE]),vy=new Int32Array([0,ae.MAX_RUNE]),Il=class{constructor(r=0,e=new an,t=!1){this.i=r,this.out=e,this.nullable=t}},Uy=class nu{static FIXED_INSTS=2;static compileRegexp(e){let t=new nu,n=t.compile(e);return t.prog.patch(n.out,t.newInst(V.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new nu;if(e.length===0)return t.prog.start=t.newInst(V.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(V.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(V.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new Mv,this.maxInst=bl.MAX_SIZE+nu.FIXED_INSTS,this.newInst(V.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new tu(`${bl.ERR_LARGE}: the program needs more than ${this.maxInst-nu.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Il(this.prog.numInst()-1,new an,!0)}nop(){let e=this.newInst(V.NOP);return e.out=new an(e.i<<1,e.i<<1),e}fail(){return new Il}cap(e){let t=this.newInst(V.CAPTURE);return t.out=new an(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Il(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(V.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(V.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new an(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new an(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(V.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new an(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new an(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Il(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(V.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new an(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(V.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=q.FOLD_CASE,(e.length!==1||ae.simpleFold(e[0])===e[0])&&(t&=~q.FOLD_CASE),s.arg=t,n.out=new an(n.i<<1,n.i<<1),(t&q.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=V.RUNE1:e.length===2&&e[0]===0&&e[1]===ae.MAX_RUNE?s.op=V.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===$.CODES[`
`]-1&&e[2]===$.CODES[`
`]+1&&e[3]===ae.MAX_RUNE&&(s.op=V.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(V.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(vy,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(V.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new an(c.i<<1,c.i<<1),c}compile(e){return ff.walk(e,this.walker)}leaf(e){switch(e.op){case P.Op.NO_MATCH:return this.fail();case P.Op.EMPTY_MATCH:return this.nop();case P.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case P.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case P.Op.ANY_CHAR_NOT_NL:return this.rune(Gv,0);case P.Op.ANY_CHAR:return this.rune(vy,0);case P.Op.BEGIN_LINE:return this.empty(W.EMPTY_BEGIN_LINE);case P.Op.END_LINE:return this.empty(W.EMPTY_END_LINE);case P.Op.BEGIN_TEXT:return this.empty(W.EMPTY_BEGIN_TEXT);case P.Op.END_TEXT:return this.empty(W.EMPTY_END_TEXT);case P.Op.WORD_BOUNDARY:return this.empty(W.EMPTY_WORD_BOUNDARY);case P.Op.NO_WORD_BOUNDARY:return this.empty(W.EMPTY_NO_WORD_BOUNDARY);case P.Op.CONCAT:case P.Op.ALTERNATE:return this.nop();default:throw new tu("regexp: unhandled case in compile")}}enter(e){switch(e.op){case P.Op.PLB:case P.Op.NLB:case P.Op.STAR:case P.Op.PLUS:case P.Op.QUEST:return{result:void 0,sub:null};case P.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case P.Op.CONCAT:case P.Op.ALTERNATE:return{result:void 0,f:null};default:throw new tu("regexp: unhandled case in compile")}}child(e,t,n){e.op===P.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===P.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case P.Op.PLB:case P.Op.NLB:return this.lookBehind(t.sub,e.lb);case P.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case P.Op.STAR:return this.star(t.sub,(e.flags&q.NON_GREEDY)!==0);case P.Op.PLUS:return this.plus(t.sub,(e.flags&q.NON_GREEDY)!==0);case P.Op.QUEST:return this.quest(t.sub,(e.flags&q.NON_GREEDY)!==0);case P.Op.CONCAT:case P.Op.ALTERNATE:return t.f;default:throw new tu("regexp: unhandled case in compile")}}},Hy=class Rt{static simplify(e){return e===null?null:ff.walk(e,Rt.WALKER)}static WALKER={leaf:e=>Rt.leaf(e),enter:e=>Rt.enter(e),child:(e,t,n,s)=>Rt.child(e,t,n,s),leave:(e,t)=>Rt.leave(e,t)};static leaf(e){if(e.op===P.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new P(P.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ae.MAX_RUNE)return new P(P.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===$.CODES[`
`]-1&&e.runes[2]===$.CODES[`
`]+1&&e.runes[3]===ae.MAX_RUNE)return new P(P.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case P.Op.PLB:case P.Op.NLB:case P.Op.CAPTURE:case P.Op.STAR:case P.Op.PLUS:case P.Op.QUEST:return{result:void 0,subs:null,sub:null};case P.Op.CONCAT:case P.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case P.Op.REPEAT:return e.min===0&&e.max===0?{result:new P(P.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===P.Op.CONCAT){if(n.op===P.Op.NO_MATCH){t.result=new P(P.Op.NO_MATCH);return}if(n.op===P.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===P.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===P.Op.NO_MATCH){t.changed=!0;return}if(n.op===P.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case P.Op.PLB:case P.Op.NLB:case P.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=P.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case P.Op.CONCAT:case P.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new P(e.op===P.Op.CONCAT?P.Op.EMPTY_MATCH:P.Op.NO_MATCH);if(n.length===1)return n[0];let s=P.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case P.Op.STAR:case P.Op.PLUS:case P.Op.QUEST:return Rt.simplify1(e.op,e.flags,t.sub,e);case P.Op.REPEAT:return Rt.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Rt.simplify1(P.Op.STAR,e.flags,t,null);if(e.min===1)return Rt.simplify1(P.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(Rt.simplify1(P.Op.PLUS,e.flags,t,null)),Rt.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=Rt.simplify1(P.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=Rt.simplify1(P.Op.QUEST,e.flags,Rt.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?Rt.concat(n):new P(P.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===P.Op.NO_MATCH)return new P(P.Op.NO_MATCH);if(i.op!==P.Op.EMPTY_MATCH){if(i.op===P.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new P(P.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new P(P.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===P.Op.EMPTY_MATCH)return n;if(n.op===P.Op.NO_MATCH)return e===P.Op.PLUS?n:new P(P.Op.EMPTY_MATCH);if(e===n.op&&(t&q.NON_GREEDY)===(n.flags&q.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&q.NON_GREEDY)===(t&q.NON_GREEDY)&&n===s.subs[0])return s;let i=new P(e);return i.flags=t,i.subs=[n],i}},Uv=class Hs{static initTest(e){let t=Hs.compile(e),n=new Hs(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Hs.compileImpl(e,q.PERL,!1)}static compilePOSIX(e){return Hs.compileImpl(e,q.POSIX,!0)}static compileImpl(e,t,n){let s=bl.parse(e,t),i=s.maxCap(),a=s.namedGroups,o=Fv.build(s);s=Hy.simplify(s);let c=Uy.compileRegexp(s),l=new Hs(e,c,i,n);l.prefilter=o.type===Te.Type.NONE?null:o;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=W.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Hs.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=lf.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new df(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===q.ANCHOR_START||n===q.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===q.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===q.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}else if(n===q.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new Tv(this.prog):null}createPrefilterState(){return this.prefilter!==null?new Lv(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===q.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return lf.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=wl.maxBitStateLen(this.prog)?wl.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,n);if(o!==null)return o?[]:null;if(e.endPos()<=wl.maxBitStateLen(this.prog))return wl.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Vy.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof $s||(W.isByteArray(e)?e=qs.utf8(e):e=qs.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,o=null){let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n,s):xe.fromUTF8(e.asBytes(),0,n,s),l=i===q.ANCHOR_BOTH?i:q.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,o)}matchMachineInput(e,t,n,s,i,a=null,o=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?xe.fromUTF16(e.asCharSequence(),0,n):xe.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,o);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=xe.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(o,i,q.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let g=o.step(i)&7;if(i+g>d[1]?i+=g:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;o<t&&a<=i;){let d=this.executeEngine(e,a,q.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let g=!0;if(d[1]===a){d[0]===c&&(g=!1);let w=e.step(a);w<0?a=i+1:a+=w&7}else a=d[1];c=d[1],g&&(s.push(n(this.pad(d))),o++)}return s}findUTF8(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF8(e),0,q.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(xe.fromUTF16(e),0,q.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(xe.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(xe.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(xe.fromUTF16(e),t);return n.length===0?null:n}},_k=class js{static UNANCHORED=q.UNANCHORED;static ANCHOR_START=q.ANCHOR_START;static ANCHOR_BOTH=q.ANCHOR_BOTH;constructor(e=js.UNANCHORED,t=0,n=8388608){if(![js.UNANCHORED,js.ANCHOR_START,js.ANCHOR_BOTH].includes(e))throw new Oy("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(W.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:W.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=q.PERL;(t&wt.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&wt.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new tu("Cannot add patterns after compile");W.checkPattern(e),e=W.toText(e);let t=e;(this.jsFlags&wt.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&wt.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&wt.MULTILINE)!==0&&(t=`(?m)${t}`);let n=bl.parse(t,this.re2Flags);return this.regexps.push(Hy.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=Uy.compileSet(this.regexps),this.dfa=new df(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=W.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e),n=q.UNANCHORED;this.anchor===js.ANCHOR_START?n=q.ANCHOR_START:this.anchor===js.ANCHOR_BOTH&&(n=q.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Vy.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},jy=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],Hv=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=ae.MAX_RUNE&&e.push([t,ae.MAX_RUNE]),e},Dl=r=>`\\x{${r.toString(16).toUpperCase()}}`,qy=r=>r.map(([e,t])=>e===t?Dl(e):`${Dl(e)}-${Dl(t)}`).join(""),Sy=qy(jy),jv=qy(Hv(jy)),qv="[^\\n\\r\\x{2028}\\x{2029}]",$v="unsupported named backreference",Ry="unsupported class set syntax of the v flag",Kv=class nr{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!nr.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!W.isString(e))return e;e=W.toText(e);let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,h=0,d=[],g=!1,w=null,p=0;for(;p<c;){let x=e[p];if(x==="\\"){if(p+1<c)switch(x=e[p+1],x){case"\\":a+="\\\\",p+=2;continue;case"c":if(p+2<c){let Y=e[p+2].charCodeAt(0);if(Y>=65&&Y<=90||Y>=97&&Y<=122){let oe=Y%32;a+="\\x",a+=(oe>>4).toString(16).toUpperCase(),a+=(oe&15).toString(16).toUpperCase(),p+=3,o=!0;continue}}a+="c",p+=2,o=!0;continue;case"u":if(p+2<c)if(e[p+2]==="{"){let Y=p+3,oe=!1,we=!1;for(;Y<c;){let fe=e[Y];if(fe==="}"){we=!0;break}if(!nr.isHexadecimal(fe))break;oe=!0,Y++}if(we&&oe){a+="\\x",p+=2,o=!0;continue}}else{let Y=nr.unicodeEscapeAt(e,p);if(Y>=0){let oe=Y>=55296&&Y<=56319?nr.unicodeEscapeAt(e,p+6):-1;oe>=56320&&oe<=57343?(a+=Dl((Y-55296<<10)+(oe-56320)+65536),p+=12):(a+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),o=!0;continue}}a+="u",p+=2,o=!0;continue;case"x":{let Y=!1;if(p+2<c&&e[p+2]==="{"){let oe=p+3,we=!1,fe=!1;for(;oe<c;){let R=e[oe];if(R==="}"){fe=!0;break}if(!nr.isHexadecimal(R))break;we=!0,oe++}fe&&we&&(Y=!0)}else p+3<c&&nr.isHexadecimal(e[p+2])&&nr.isHexadecimal(e[p+3])&&(Y=!0);Y?(a+="\\x",p+=2):(a+="x",p+=2,o=!0);continue}case"s":case"S":{l?(a+=x==="s"?Sy:jv,p+=2,e[p]==="-"&&!i&&(a+="\\-",p+=1)):(a+=(x==="s"?"[":"[^")+Sy+"]",p+=2),o=!0;continue}case"k":if(!l&&w===null){let Y=e[p+2]==="<"?e.indexOf(">",p+3):-1;w=Y<0?"\\k":e.substring(p,Y+1)}a+="k",p+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+x,p+=2;continue;default:{if(x==="q"&&l&&i)throw new ke(Ry,e.substring(h));let Y=e.codePointAt(p+1);if(Y>=48&&Y<=57||Y>=65&&Y<=90||Y>=97&&Y<=122){let oe=W.charCount(Y);a+=e.substring(p+1,p+1+oe),p+=oe+1,o=!0}else{a+="\\";let oe=W.charCount(Y);a+=e.substring(p+1,p+1+oe),p+=oe+1}continue}}}else if(x==="/"){a+="\\/",p+=1,o=!0;continue}else if(x==="."&&!l&&n&&!s){a+=qv,p+=1,o=!0;continue}else{if(l&&i&&(x==="["||(x==="-"||x==="&")&&e[p+1]===x))throw new ke(Ry,e.substring(h));if(l&&x==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){a+="\\-",p+=1,o=!0;continue}else if(x==="["){if(!l&&e[p+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",p+=2,o=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){a+="[\\x00-\\x{10FFFF}]",p+=3,o=!0;continue}l||(h=p),l=!0}else if(x==="]")l=!1;else if(!l&&x==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<c&&!"=!>)".includes(e[p+3])){g=!0,a+="(?P<",p+=3,o=!0;continue}s=nr.dotAllInGroup(e,p+2,s)}}else!l&&x===")"&&d.length>0&&(s=d.pop())}let z=e.codePointAt(p),te=W.charCount(z);a+=e.substring(p,p+te),p+=te}if(g&&w!==null)throw new ke($v,w);let N=o?a:e;return t.length>0?`(?${t})${N}`:N}},Py=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},Al=class xn{static CASE_INSENSITIVE=wt.CASE_INSENSITIVE;static DOTALL=wt.DOTALL;static MULTILINE=wt.MULTILINE;static DISABLE_UNICODE_GROUPS=wt.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=wt.LONGEST_MATCH;static LOOKBEHINDS=wt.LOOKBEHINDS;static quote(e){return W.quoteMeta(e)}static quoteReplacement(e,t=!1){return ny.quoteReplacement(e,t)}static translateRegExp(e){return Kv.translate(e)}static compile(e,t=0){W.checkPattern(e),W.checkFlags(t),e=W.toText(e);let n=e;(t&xn.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&xn.DOTALL)!==0&&(n=`(?s)${n}`),(t&xn.MULTILINE)!==0&&(n=`(?m)${n}`);let s=q.PERL;(t&xn.DISABLE_UNICODE_GROUPS)!==0&&(s&=~q.UNICODE_GROUPS),(t&xn.LOOKBEHINDS)!==0&&(s|=q.LOOKBEHIND);let i=new xn(e,t);return i.re2Input=Uv.compileImpl(n,s,(t&xn.LONGEST_MATCH)!==0),i}static matches(e,t){return xn.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new xn(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return W.isByteArray(e)&&(e=qs.utf8(e)),new ny(this,e)}test(e){return W.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=W.isByteArray(e)?xe.fromUTF8(e):xe.fromUTF16(e);return this.re2Input.executeEngine(t,0,q.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Py(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:W.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Py(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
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
 */var Za="13.5.0";function eI(r){Za=r}/**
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
 */var Bi=new Ar("@firebase/firestore");function ca(){return Bi.logLevel}function Q(r,...e){if(Bi.logLevel<=Ae.DEBUG){let t=e.map(Nm);Bi.debug(`Firestore (${Za}): ${r}`,...t)}}function Ze(r,...e){if(Bi.logLevel<=Ae.ERROR){let t=e.map(Nm);Bi.error(`Firestore (${Za}): ${r}`,...t)}}function ln(r,...e){if(Bi.logLevel<=Ae.WARN){let t=e.map(Nm);Bi.warn(`Firestore (${Za}): ${r}`,...t)}}function Nm(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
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
 */function ue(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,tI(r,n,t)}function tI(r,e,t){let n=`FIRESTORE (${Za}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Ze(n),new Error(n)}function ee(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||tI(e,s,n)}function he(r,e){return r}/**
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
 */function Jv(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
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
 */var Ea=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=Jv(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function Ee(r,e){return r<e?-1:r>e?1:0}function wu(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return pf(s)===pf(i)?Ee(s,i):pf(s)?1:-1}return Ee(r.length,e.length)}var zv=55296,Wv=57343;function pf(r){let e=r.charCodeAt(0);return e>=zv&&e<=Wv}function _a(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function nI(r){return r+"\0"}/**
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
 */var $e=class r{constructor(e,t){this.comparator=e,this.root=t||Un.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Un.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Un.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new fa(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new fa(this.root,e,this.comparator,!1)}getReverseIterator(){return new fa(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new fa(this.root,e,this.comparator,!0)}},fa=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Un=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ue(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ue(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ue(27949);return e+(this.isRed()?0:1)}};Un.EMPTY=null,Un.RED=!0,Un.BLACK=!1;Un.EMPTY=new class{constructor(){this.size=0}get key(){throw ue(57766)}get value(){throw ue(16141)}get color(){throw ue(16727)}get left(){throw ue(29726)}get right(){throw ue(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Un(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Le=class r{constructor(e){this.comparator=e,this.data=new $e(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new jl(this.data.getIterator())}getIteratorFrom(e){return new jl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},jl=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function na(r){return r.hasNext()?r.getNext():void 0}/**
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
 */var H={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Z=class extends jt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var ya="__name__",ql=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&ue(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&ue(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return Ee(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):wu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return er.fromString(e.substring(4,e.length-2))}},Se=class r extends ql{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new Z(H.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},Qv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,rt=class la extends ql{construct(e,t,n){return new la(e,t,n)}static isValidIdentifier(e){return Qv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),la.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===ya}static keyField(){return new la([ya])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new Z(H.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new Z(H.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Z(H.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new Z(H.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new la(t)}static emptyPath(){return new la([])}};/**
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
 */var Zt=class r{constructor(e){this.fields=e,e.sort(rt.comparator)}static empty(){return new r([])}unionWith(e){let t=new Le(rt.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return _a(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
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
 */function di(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function os(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function rI(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function sI(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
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
 */function iI(r,e,t){if(!t)throw new Z(H.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function aI(r,e,t,n){if(e===!0&&n===!0)throw new Z(H.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function $y(r){if(!se.isDocumentKey(r))throw new Z(H.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Ky(r){if(se.isDocumentKey(r))throw new Z(H.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function ec(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function tc(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":ue(12329,{type:typeof r})}function xi(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new Z(H.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=tc(r);throw new Z(H.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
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
 */function et(r,e){let t={typeString:r};return e&&(t.value=e),t}function nc(r,e){if(!ec(r))throw new Z(H.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new Z(H.INVALID_ARGUMENT,t);return!0}/**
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
 */var Jy=-62135596800,zy=1e6,He=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*zy);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new Z(H.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Z(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Z(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Jy)throw new Z(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Z(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/zy}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new Z(H.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?Ee(this.nanoseconds,e.nanoseconds):Ee(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(nc(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Jy;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};He._jsonSchemaVersion="firestore/timestamp/1.0",He._jsonSchema={type:et("string",He._jsonSchemaVersion),seconds:et("number"),nanoseconds:et("number")};/**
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
 */var $l=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var Ge=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new $l("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ee(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ge.EMPTY_BYTE_STRING=new Ge("");var Yv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function lr(r){if(ee(!!r,39018),typeof r=="string"){let e=0,t=Yv.exec(r);if(ee(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:qe(r.seconds),nanos:qe(r.nanos)}}function qe(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function wn(r){return typeof r=="string"?Ge.fromBase64String(r):Ge.fromUint8Array(r)}/**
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
 */var oI="server_timestamp",uI="__type__",cI="__previous_value__",lI="__local_write_time__";function iB(r){return(r?.mapValue?.fields||{})[uI]?.stringValue===oI}function rc(r){let e=r.mapValue.fields[cI];return iB(e)?rc(e):e}function wa(r){let e=lr(r.mapValue.fields[lI].timestampValue);return new He(e.seconds,e.nanos)}/**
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
 */var Tf=class{constructor(e,t,n,s,i,a,o,c,l,h,d,g,w){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=g,this.grpcFlowControlWindow=w}},Kl="(default)",Gr=class r{constructor(e,t){this.projectId=e,this.database=t||Kl}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Kl}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function hI(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new Z(H.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Gr(r.options.projectId,e)}/**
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
 */var mt,pa,bf,xl,Ll,lu;Xe.C=59,Xe.p=646456993,Xe.m=-646457032,Xe.M=0xccccccccccccd00,Xe.oe=0x8000000000000000n,Xe.H=2147483648,Xe.te=0x00000000ffffffffn,Xe._e=0xffffffff00000000n,Xe.N=Math.log(10)/Math.log(2),Xe.B=1/Math.log(2),Xe.q=2147483647,Xe.S=0xffffffffn,Xe.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Xe.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ve=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Xe.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===dt(r,mt,"f",pa)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===dt(r,mt,"f",pa)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+dt(r,mt,"m",bf).call(r,this.u)+dt(r,mt,"m",bf).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Xe.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,dt(r,mt,"m",lu).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;dt(r,mt,"m",xl).call(r,e,n);)t[s++]=dt(r,mt,"m",Ll).call(r,e,n++);if(e[n]==="."){let c=++n;for(;dt(r,mt,"m",xl).call(r,e,n);)t[s++]=dt(r,mt,"m",Ll).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;dt(r,mt,"m",xl).call(r,e,n);)if(c=10*c+dt(r,mt,"m",Ll).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=Xe.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};mt=Ve,bf=function(e){return e.toString(16).padStart(16,"0")},xl=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Ll=function(e,t){return e.codePointAt(t)-48},lu=function(e){return e+Xe.q},pa={value:Number(Xe.S)},Ve.he=new Ve(!1,0,0n,0n),Ve.Te=new Ve(!0,0,0n,0n),Ve.NaN=new Ve(!1,dt(Ve,mt,"f",pa),1n<<63n,0n),Ve.le=new Ve(!0,dt(Ve,mt,"f",pa),0n,0n),Ve.Ee=new Ve(!1,dt(Ve,mt,"f",pa),0n,0n),new Ve(!0,dt(Ve,mt,"m",lu).call(Ve,63),0n,0n),new Ve(!1,dt(Ve,mt,"m",lu).call(Ve,0),0n,0n),new Ve(!0,dt(Ve,mt,"m",lu).call(Ve,0),0n,0n);/**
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
 */var ri=-1;function aB(r){return r==null}function Ia(r){return r===0&&1/r==-1/0}function BI(r){return typeof r=="number"&&Number.isInteger(r)&&!Ia(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function dI(r){return typeof r=="string"}/**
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
 */var oB="__type__",uB="__vector__",fi="value",Xv="server_timestamp",km="__min__",sc="__max__",Fn="__regex__",Da="pattern",Ta="options",pi="__oid__",us="__int__",hr="__decimal128__",ir="__request_timestamp__",Iu="seconds",Du="increment",ba="__binary__",Br={nullValue:"NULL_VALUE"},Zs={mapValue:{fields:{__type__:{stringValue:sc}}}},fI={mapValue:{fields:{[oB]:{stringValue:uB},[fi]:{arrayValue:{}}}}},Om={mapValue:{fields:{[km]:{nullValue:"NULL_VALUE"}}}},xm={mapValue:{fields:{[sc]:{nullValue:"NULL_VALUE"}}}},pI={mapValue:{fields:{[pi]:{stringValue:""}}}},gI={mapValue:{fields:{[ir]:{mapValue:{fields:{[Iu]:{integerValue:0},[Du]:{integerValue:0}}}}}}},mI={mapValue:{fields:{[Fn]:{mapValue:{fields:{[Da]:{stringValue:""},[Ta]:{stringValue:""}}}}}}},de,on;(on=de||(de={})).Pe="regexValue",on.Ie="bsonObjectIdValue",on.Re="int32Value",on.Ae="decimal128Value",on.Ve="bsonTimestampValue",on.de="bsonBinaryValue",on.fe="minKeyValue",on.me="maxKeyValue",on.pe="maxValue",on.ge="vectorValue",on.ye="serverTimestampValue",on.we="regularMapValue";var Wy={[uB]:de.ge,[sc]:de.pe,[Xv]:de.ye},CI={[Fn]:de.Pe,[pi]:de.Ie,[us]:de.Re,[hr]:de.Ae,[ir]:de.Ve,[ba]:de.de,[km]:de.fe,[sc]:de.me},Zv=new Set(Object.values(CI)),Jt={booleanValue:!0},Et={booleanValue:!1};function st(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return ue(28295,{value:r});switch(ic(r)){case de.ye:return 6;case de.pe:return 9007199254740991;case de.ge:return 14;case de.Pe:return 12;case de.Ie:return 10;case de.Re:case de.Ae:return 3;case de.Ve:return 5;case de.de:return 8;case de.fe:return 1;case de.me:return 16;default:return 15}}function hn(r,e,t){if(r===e)return!0;let n=st(r);if(n!==st(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return wa(r).isEqual(wa(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=lr(i.timestampValue),c=lr(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return wI(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return qe(i.geoPointValue.latitude)===qe(a.geoPointValue.latitude)&&qe(i.geoPointValue.longitude)===qe(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,o){if(Bn(i)&&Bn(a))return _I(i,a)===0;if("integerValue"in i&&"integerValue"in a||Ur(i)&&Ur(a))return bu(i)===bu(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=qe(i.doubleValue),l=qe(a.doubleValue);else{if(!o?.be)return!1;c=qe(i.integerValue??i.doubleValue),l=qe(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||Ia(c)===Ia(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return _a(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>hn(s,i,t));case 14:case 15:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(di(c)!==di(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!hn(c[h],l[h],o)))return!1;return!0})(r,e,t);case 5:return yI(r,e)===0;case 12:return II(r,e)===0;case 10:return DI(r,e)===0;default:return ue(52216,{left:r})}}function Tu(r,e){return(r.values||[]).find(t=>hn(t,e))!==void 0}function Ot(r,e){if(r===e)return 0;let t=st(r),n=st(e);if(t!==n)return Ee(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return Ee(r.booleanValue,e.booleanValue);case 3:return Au(r,e);case 4:return Yy(r.timestampValue,e.timestampValue);case 6:return Yy(wa(r),wa(e));case 7:return wu(r.stringValue,e.stringValue);case 8:return wI(r,e);case 9:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let h=Ee(o[l],c[l]);if(h!==0)return h}return Ee(o.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=Ee(qe(i.latitude),qe(a.latitude));return o!==0?o:Ee(qe(i.longitude),qe(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Xy(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[fi]?.arrayValue,h=c[fi]?.arrayValue,d=Ee(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Xy(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===Zs.mapValue&&a===Zs.mapValue)return 0;if(i===Zs.mapValue)return 1;if(a===Zs.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let g=wu(c[d],h[d]);if(g!==0)return g;let w=Ot(o[c[d]],l[h[d]]);if(w!==0)return w}return Ee(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return yI(r,e);case 12:return II(r,e);case 10:return DI(r,e);default:throw ue(23264,{ve:t})}}function bu(r){let e;return e=Ur(r)?r.mapValue.fields[us].integerValue:r.integerValue||r.doubleValue,qe(e)}function EI(r){return r.mapValue.fields[hr].stringValue}function Au(r,e){if(Bn(r)||Bn(e))return _I(r,e);let t=bu(r),n=bu(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:Ee(t,n)}function _I(r,e){let t=Qy(r),n=Qy(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Qy(r){return Bn(r)?Ve.fromString(EI(r)):Ve.fromNumber(bu(r))}function Yy(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Ee(r,e);let t=lr(r),n=lr(e),s=Ee(t.seconds,n.seconds);return s!==0?s:Ee(t.nanos,n.nanos)}function Xy(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=Ot(t[s],n[s]);if(i!==void 0&&i!==0)return i}return Ee(t.length,n.length)}function yI(r,e){let t=r.mapValue.fields?.[ir].mapValue?.fields?.[Iu],n=e.mapValue.fields?.[ir].mapValue?.fields?.[Iu],s=r.mapValue.fields?.[ir].mapValue?.fields?.[Du],i=e.mapValue.fields?.[ir].mapValue?.fields?.[Du],a=Au(t,n);return a!==0?a:Au(s,i)}function Zy(r){if("bytesValue"in r)return{subtype:0,bytes:wn(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[ba],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=wn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:Ge.fromUint8Array(a)}}function wI(r,e){let t=Zy(r),n=Zy(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function II(r,e){let t=r.mapValue.fields,n=t?.[Fn]?.mapValue?.fields?.[Da]?.stringValue??"",s=t?.[Fn]?.mapValue?.fields?.[Ta]?.stringValue??"",i=e.mapValue.fields,a=i?.[Fn]?.mapValue?.fields?.[Da]?.stringValue??"",o=i?.[Fn]?.mapValue?.fields?.[Ta]?.stringValue??"",c=wu(n,a);return c!==0?c:Ee(s,o)}function DI(r,e){return wu(r.mapValue.fields?.[pi]?.stringValue??"",e.mapValue.fields?.[pi]?.stringValue??"")}function Aa(r){return Af(r)}function Af(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=lr(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return wn(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return se.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=Af(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${Af(t.fields[a])}`;return s+"}"})(r.mapValue):ue(61005,{value:r})}function Jl(r){switch(st(r)){case 0:case 2:return 4;case 3:return Bn(r)?16:8;case 4:case 11:return 16;case 6:let e=rc(r);return e?16+Jl(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?wn(r.bytesValue).approximateByteSize():ew(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Jl(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return ew(r.mapValue);default:throw ue(13486,{value:r})}}function ew(r){let e=0;return os(r.fields,(t,n)=>{e+=t.length+Jl(n)}),e}function gi(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Mn(r){return!!r&&"integerValue"in r}function Vn(r){return!!r&&"doubleValue"in r}function Bn(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return di(e)===1&&e[hr]&&!!e[hr].stringValue}function Ur(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return di(e)===1&&e[us]?.integerValue!==void 0}function dr(r){return Mn(r)||Vn(r)||!!r&&Ur(r)||!!r&&Bn(r)}function Hr(r){return!!r&&"arrayValue"in r}function en(r){return!!r&&"nullValue"in r}function _t(r){return!(!Vn(r)||!isNaN(Number(r.doubleValue)))||!(!Bn(r)||EI(r)!=="NaN")}function si(r){return!!r&&"mapValue"in r}function ic(r){if(!r.mapValue?.fields)return de.we;let e=r.mapValue.fields,t=e[oB]?.stringValue;if(t&&Wy[t])return Wy[t];if(di(e)===1){let n=Object.keys(e);return CI[n[0]]??de.we}return de.we}function vf(r){return(r?.mapValue?.fields||{})[oB]?.stringValue===uB}function Sf(r){return(r?.mapValue?.fields||{})[fi]?.arrayValue}function Bu(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return os(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=Bu(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Bu(r.arrayValue.values[t]);return e}return{...r}}function eS(r){if("nullValue"in r)return Br;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return gi(Gr.empty(),se.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return ue(35942,{value:r});switch(ic(r)){case de.ge:return fI;case de.Ie:return pI;case de.Ve:return gI;case de.de:return{bytesValue:""};case de.Pe:return mI;case de.Re:case de.Ae:return{doubleValue:NaN};case de.fe:return Om;case de.me:return xm;default:return{mapValue:{}}}}function tS(r){if("nullValue"in r)return Om;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return gI;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return gi(Gr.empty(),se.empty());if("referenceValue"in r)return pI;if("geoPointValue"in r)return mI;if("arrayValue"in r)return fI;if(!("mapValue"in r))return ue(61959,{value:r});switch(ic(r)){case de.ge:return{mapValue:{}};case de.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case de.Ve:return{stringValue:""};case de.de:return gi(Gr.empty(),se.empty());case de.Pe:return{arrayValue:{}};case de.Re:case de.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case de.fe:return{booleanValue:!1};case de.me:return Zs;default:return xm}}function tw(r,e){let t=Ot(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function nw(r,e){let t=Ot(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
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
 */var Dt=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!si(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Bu(t)}setAll(e){let t=rt.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=Bu(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());si(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return hn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];si(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){os(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(Bu(this.value))}};function TI(r){let e=[];return os(r.fields,(t,n)=>{let s=new rt([t]);if(si(n)&&!(function(a){return Zv.has(ic(a))})(n)){let i=TI(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new Zt(e)}/**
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
 */function Lm(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ia(e)?"-0":e}}function ga(r){return{integerValue:""+r}}function cB(r,e,t){return BI(e)?ga(e):Lm(r,e)}/**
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
 */var va=class{constructor(){this._=void 0}};function nS(r,e,t){return r instanceof mi?(function(s,i){let a={fields:{[uI]:{stringValue:oI},[lI]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&iB(i)&&(i=rc(i)),i&&(a.fields[cI]=i),{mapValue:a}})(t,e):r instanceof jr?AI(r,e):r instanceof qr?vI(r,e):r instanceof $r?(function(s,i){let a=bI(s,i),o=rw(a)+rw(s.De);return Bn(a)||Bn(s.De)?{mapValue:{fields:{[hr]:{stringValue:o.toString()}}}}:Ur(a)?Vn(s.De)?{doubleValue:o}:Mn(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[us]:ga(o)}}}:Mn(a)&&(Mn(s.De)||Ur(s.De))?ga(o):Lm(s.serializer,o)})(r,e):r instanceof Ci?(function(s,i){return!dr(i)||_t(s.De)?s.De:_t(i)?i:Au(s.De,i)<0?s.De:i})(r,e):r instanceof Ei?(function(s,i){return!dr(i)||_t(s.De)?s.De:_t(i)?i:Au(s.De,i)>0?s.De:i})(r,e):void 0}function rS(r,e,t){return r instanceof jr?AI(r,e):r instanceof qr?vI(r,e):t}function bI(r,e){return r instanceof $r?dr(e)?e:{integerValue:0}:null}var mi=class extends va{},jr=class extends va{constructor(e){super(),this.elements=e}};function AI(r,e){let t=SI(e);for(let n of r.elements)t.some(s=>hn(s,n))||t.push(n);return{arrayValue:{values:t}}}var qr=class extends va{constructor(e){super(),this.elements=e}};function vI(r,e){let t=SI(e);for(let n of r.elements)t=t.filter(s=>!hn(s,n));return{arrayValue:{values:t}}}var vu=class extends va{constructor(e,t){super(),this.serializer=e,this.De=t}},$r=class extends vu{},Ci=class extends vu{},Ei=class extends vu{};function rw(r){return Mn(r)?qe(r.integerValue):Vn(r)?qe(r.doubleValue):Ur(r)?qe(r.mapValue.fields[us].integerValue):Bn(r)?parseFloat(r.mapValue.fields[hr].stringValue):0}function SI(r){return Hr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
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
 */var Rf=class{constructor(e,t){this.field=e,this.transform=t}};function sS(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof jr&&s instanceof jr||n instanceof qr&&s instanceof qr?_a(n.elements,s.elements,hn):n instanceof $r&&s instanceof $r||n instanceof Ci&&s instanceof Ci||n instanceof Ei&&s instanceof Ei?hn(n.De,s.De):n instanceof mi&&s instanceof mi})(r.transform,e.transform)}var Pf=class{constructor(e,t){this.version=e,this.transformResults=t}},Kt=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Fl(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Sa=class{};function RI(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new _i(r.key,Kt.none()):new Kr(r.key,r.data,Kt.none());{let t=r.data,n=Dt.empty(),s=new Le(rt.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new In(r.key,n,new Zt(s.toArray()),Kt.none())}}function iS(r,e,t){r instanceof Kr?(function(s,i,a){let o=s.value.clone(),c=iw(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof In?(function(s,i,a){if(!Fl(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=iw(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(PI(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function du(r,e,t,n){return r instanceof Kr?(function(i,a,o,c){if(!Fl(i.precondition,a))return o;let l=i.value.clone(),h=aw(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof In?(function(i,a,o,c){if(!Fl(i.precondition,a))return o;let l=aw(i.fieldTransforms,c,a),h=a.data;return h.setAll(PI(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,o){return Fl(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function aS(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=bI(n.transform,s||null);i!=null&&(t===null&&(t=Dt.empty()),t.set(n.field,i))}return t||null}function sw(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&_a(n,s,(i,a)=>sS(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Kr=class extends Sa{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},In=class extends Sa{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function PI(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function iw(r,e,t){let n=new Map;ee(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,rS(a,o,t[s]))}return n}function aw(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,nS(i,a,e))}return n}var _i=class extends Sa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},zl=class extends Sa{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var fr=class{constructor(e,t){this.position=e,this.inclusive=t}};function ow(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=se.comparator(se.fromName(a.referenceValue),t.key):n=Ot(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function uw(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!hn(r.position[t],e.position[t]))return!1;return!0}/**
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
 */var Wl=class{},ve=class r extends Wl{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new Of(e,t,n):t==="array-contains"?new Ff(e,n):t==="in"?new Ql(e,n):t==="not-in"?new Mf(e,n):t==="array-contains-any"?new Vf(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new xf(e,n):new Lf(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ot(t,this.value)):t!==null&&st(this.value)===st(t)&&this.matchesComparison(Ot(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ue(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Oe=class r extends Wl{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return Ra(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function Ra(r){return r.op==="and"}function Nf(r){return r.op==="or"}function Fm(r){return NI(r)&&Ra(r)}function NI(r){for(let e of r.filters)if(e instanceof Oe)return!1;return!0}function kf(r){if(r instanceof ve)return r.field.canonicalString()+r.op.toString()+Aa(r.value);if(Fm(r))return r.filters.map(e=>kf(e)).join(",");{let e=r.filters.map(t=>kf(t)).join(",");return`${r.op}(${e})`}}function kI(r,e){return r instanceof ve?(function(n,s){return s instanceof ve&&n.op===s.op&&n.field.isEqual(s.field)&&hn(n.value,s.value)})(r,e):r instanceof Oe?(function(n,s){return s instanceof Oe&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&kI(a,s.filters[o]),!0):!1})(r,e):void ue(19439)}function OI(r,e){let t=r.filters.concat(e);return Oe.create(t,r.op)}function xI(r){return r instanceof ve?(function(t){return`${t.field.canonicalString()} ${t.op} ${Aa(t.value)}`})(r):r instanceof Oe?(function(t){return t.op.toString()+" {"+t.getFilters().map(xI).join(" ,")+"}"})(r):"Filter"}var Of=class extends ve{constructor(e,t,n){super(e,t,n),this.key=se.fromName(n.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},xf=class extends ve{constructor(e,t){super(e,"in",t),this.keys=LI("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Lf=class extends ve{constructor(e,t){super(e,"not-in",t),this.keys=LI("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function LI(r,e){return(e.arrayValue?.values||[]).map(t=>se.fromName(t.referenceValue))}var Ff=class extends ve{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Hr(t)&&Tu(t.arrayValue,this.value)}},Ql=class extends ve{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Tu(this.value.arrayValue,t)}},Mf=class extends ve{constructor(e,t){super(e,"not-in",t)}matches(e){if(Tu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Tu(this.value.arrayValue,t)}},Vf=class extends ve{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Hr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Tu(this.value.arrayValue,n))}};/**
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
 */var yi=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function oS(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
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
 */var pe=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new He(0,0))}static max(){return new r(new He(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Tt=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,pe.min(),pe.min(),pe.min(),Dt.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,pe.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,pe.min(),pe.min(),Dt.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,pe.min(),pe.min(),Dt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(pe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Dt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Dt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=pe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Pa=-1,wi=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function Gf(r){return r.fields.find(e=>e.kind===2)}function Ks(r){return r.fields.filter(e=>e.kind!==2)}wi.UNKNOWN_ID=-1;var ii=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Na=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,dn.min())}};function FI(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=pe.fromTimestamp(n===1e9?new He(t+1,0):new He(t,n));return new dn(s,se.empty(),e)}function MI(r){return new dn(r.readTime,r.key,Pa)}var dn=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(pe.min(),se.empty(),Pa)}static max(){return new r(pe.max(),se.empty(),Pa)}};function Mm(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(r.documentKey,e.documentKey),t!==0?t:Ee(r.largestBatchId,e.largestBatchId))}/**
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
 */var Uf=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function Hf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new Uf(r,e,t,n,s,i,a)}function Yl(r){let e=he(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>kf(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),aB(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Aa(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Aa(n)).join(",")),e.Me=t}return e.Me}function Vm(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!oS(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!kI(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!uw(r.startAt,e.startAt)&&uw(r.endAt,e.endAt)}function rr(r){return!!r.isCorePipeline}function Gm(r){return!!r.path&&se.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Xl(r,e){return r.filters.filter(t=>t instanceof ve&&t.field.isEqual(e))}function cw(r,e,t){let n=Br,s=!0;for(let i of Xl(r,e)){let a=Br,o=!0;switch(i.op){case"<":case"<=":a=eS(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=Om}tw({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];tw({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function lw(r,e,t){let n=Zs,s=!0;for(let i of Xl(r,e)){let a=Zs,o=!0;switch(i.op){case">=":case">":a=tS(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=xm}nw({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];nw({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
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
 */var Ii=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function VI(r,e,t,n,s,i,a,o){return new Ii(r,e,t,n,s,i,a,o)}function eo(r){return new Ii(r)}function hw(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function uS(r){return se.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Um(r){return r.collectionGroup!==null}function ma(r){let e=he(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Le(rt.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new yi(i,n))}),t.has(rt.keyField().canonicalString())||e.Ne.push(new yi(rt.keyField(),n))}return e.Ne}function tn(r){let e=he(r);return e.Be||(e.Be=cS(e,ma(r))),e.Be}function cS(r,e){if(r.limitType==="F")return Hf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new yi(s.field,i)});let t=r.endAt?new fr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new fr(r.startAt.position,r.startAt.inclusive):null;return Hf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function lB(r,e){let t=r.filters.concat([e]);return new Ii(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function Zl(r,e,t){return new Ii(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function lS(r,e){return Vm(tn(r),tn(e))&&r.limitType===e.limitType}function fu(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>xI(s)).join(", ")}]`),aB(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Aa(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Aa(s)).join(",")),`Target(${n})`})(tn(r))}; limitType=${r.limitType})`}function hB(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):se.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of ma(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=ow(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,ma(n),s)||n.endAt&&!(function(a,o,c){let l=ow(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,ma(n),s))})(r,e)}function Hm(r){return(e,t)=>{let n=!1;for(let s of ma(r)){let i=hS(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function hS(r,e,t){let n=r.field.isKeyField()?se.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?Ot(c,l):ue(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return ue(19790,{direction:r.dir})}}/**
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
 */var jf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var tt,Pe;function BS(r){switch(r){case H.OK:return ue(64938);case H.CANCELLED:case H.UNKNOWN:case H.DEADLINE_EXCEEDED:case H.RESOURCE_EXHAUSTED:case H.INTERNAL:case H.UNAVAILABLE:case H.UNAUTHENTICATED:return!1;case H.INVALID_ARGUMENT:case H.NOT_FOUND:case H.ALREADY_EXISTS:case H.PERMISSION_DENIED:case H.FAILED_PRECONDITION:case H.ABORTED:case H.OUT_OF_RANGE:case H.UNIMPLEMENTED:case H.DATA_LOSS:return!0;default:return ue(15467,{code:r})}}function GI(r){if(r===void 0)return Ze("GRPC error has no .code"),H.UNKNOWN;switch(r){case tt.OK:return H.OK;case tt.CANCELLED:return H.CANCELLED;case tt.UNKNOWN:return H.UNKNOWN;case tt.DEADLINE_EXCEEDED:return H.DEADLINE_EXCEEDED;case tt.RESOURCE_EXHAUSTED:return H.RESOURCE_EXHAUSTED;case tt.INTERNAL:return H.INTERNAL;case tt.UNAVAILABLE:return H.UNAVAILABLE;case tt.UNAUTHENTICATED:return H.UNAUTHENTICATED;case tt.INVALID_ARGUMENT:return H.INVALID_ARGUMENT;case tt.NOT_FOUND:return H.NOT_FOUND;case tt.ALREADY_EXISTS:return H.ALREADY_EXISTS;case tt.PERMISSION_DENIED:return H.PERMISSION_DENIED;case tt.FAILED_PRECONDITION:return H.FAILED_PRECONDITION;case tt.ABORTED:return H.ABORTED;case tt.OUT_OF_RANGE:return H.OUT_OF_RANGE;case tt.UNIMPLEMENTED:return H.UNIMPLEMENTED;case tt.DATA_LOSS:return H.DATA_LOSS;default:return ue(39323,{code:r})}}(Pe=tt||(tt={}))[Pe.OK=0]="OK",Pe[Pe.CANCELLED=1]="CANCELLED",Pe[Pe.UNKNOWN=2]="UNKNOWN",Pe[Pe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Pe[Pe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Pe[Pe.NOT_FOUND=5]="NOT_FOUND",Pe[Pe.ALREADY_EXISTS=6]="ALREADY_EXISTS",Pe[Pe.PERMISSION_DENIED=7]="PERMISSION_DENIED",Pe[Pe.UNAUTHENTICATED=16]="UNAUTHENTICATED",Pe[Pe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Pe[Pe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Pe[Pe.ABORTED=10]="ABORTED",Pe[Pe.OUT_OF_RANGE=11]="OUT_OF_RANGE",Pe[Pe.UNIMPLEMENTED=12]="UNIMPLEMENTED",Pe[Pe.INTERNAL=13]="INTERNAL",Pe[Pe.UNAVAILABLE=14]="UNAVAILABLE",Pe[Pe.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var Dn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){os(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return sI(this.inner)}size(){return this.innerSize}};/**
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
 */var dS=new $e(se.comparator);function ut(){return dS}var UI=new $e(se.comparator);function zs(...r){let e=UI;for(let t of r)e=e.insert(t.key,t);return e}function HI(r){let e=UI;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function un(){return pu()}function jI(){return pu()}function pu(){return new Dn(r=>r.toString(),(r,e)=>r.isEqual(e))}var fS=new $e(se.comparator),pS=new Le(se.comparator);function Ie(...r){let e=pS;for(let t of r)e=e.add(t);return e}var gS=new Le(Ee);function jm(){return gS}/**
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
 */var ES=new er([4294967295,4294967295],0);function Bw(r){let e=CS().encode(r),t=new zd;return t.update(e),new Uint8Array(t.digest())}function dw(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new er([t,n],0),new er([s,i],0)]}var qf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new ei(`Invalid padding: ${t}`);if(n<0)throw new ei(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new ei(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new ei(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=er.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(er.fromNumber(n)));return s.compare(ES)===1&&(s=new er([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=Bw(e),[n,s]=dw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=Bw(e),[n,s]=dw(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},ei=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var ka=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Su.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(pe.min(),s,new $e(Ee),ut(),ut(),Ie())}},Su=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Ie(),Ie(),Ie())}};/**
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
 */var Ca=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},eh=class{constructor(e,t){this.targetId=e,this.Ge=t}},th=class{constructor(e,t,n=Ge.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},nh=class{constructor(e){this.targetId=e,this.je=0,this.ze=fw(),this.He=Ge.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=Ie(),t=Ie(),n=Ie();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:ue(38017,{changeType:i})}}),new Su(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=fw()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,ee(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},iu="WatchChangeAggregator",$f=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=ut(),this.Et=vl(),this.ht=ut(),this.Tt=vl(),this.Pt=new $e(Ee)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:ue(56790,{state:e.state})}else Q(iu,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return rr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Gm(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new se(rr(i)?Se.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,Tt.newNoDocument(a,pe.min()))}else ee(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}mS?.o((function(h,d,g,w,p){let N={localCacheCount:h,existenceFilterCount:d.count,databaseId:g.database,projectId:g.projectId},x=d.unchangedNames;return x&&(N.bloomFilter={applied:p===0,hashCount:x?.hashCount??0,bitmapLength:x?.bits?.bitmap?.length??0,padding:x?.bits?.padding??0,mightContain:z=>w?.mightContain(z)??!1}),N})(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=wn(n).toUint8Array()}catch(c){if(c instanceof $l)return ln("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new qf(a,s,i)}catch(c){return ln(c instanceof ei?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=rr(o.target)?Se.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new se(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,Tt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=Ie();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new ka(e,t,this.Pt,this.lt,this.ht,n);return this.lt=ut(),this.Et=vl(),this.ht=ut(),this.Tt=vl(),this.Pt=new $e(Ee),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void Q(iu,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),rr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(rr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):Q(iu,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(Q(iu,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new nh(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Le(Ee),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Le(Ee),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||Q(iu,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new nh(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function vl(){return new $e(se.comparator)}function fw(){return new $e(se.comparator)}var _S={asc:"ASCENDING",desc:"DESCENDING"},yS={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},wS={and:"AND",or:"OR"},Kf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Jf(r,e){return r.useProto3Json||aB(e)?e:{value:e}}function ai(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function qm(r){let e=lr(r);return new He(e.seconds,e.nanos)}function zf(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Ml(r,e){return ai(r,e.toTimestamp())}function Gt(r){return ee(!!r,49232),pe.fromTimestamp(qm(r))}function $m(r,e){return Wf(r,e).canonicalString()}function Wf(r,e){let t=(function(s){return new Se(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function qI(r){let e=Se.fromString(r);return ee(eD(e),10190,{key:e.toString()}),e}function Ru(r,e){return $m(r.databaseId,e.path)}function oi(r,e){let t=qI(e);if(t.get(1)!==r.databaseId.projectId)throw new Z(H.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new Z(H.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new se(JI(t))}function $I(r,e){return $m(r.databaseId,e)}function KI(r){let e=qI(r);return e.length===4?Se.emptyPath():JI(e)}function Qf(r){return new Se(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function JI(r){return ee(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function pw(r,e,t){return{name:Ru(r,e),fields:t.value.mapValue.fields}}function IS(r,e,t){let n=oi(r,e.name),s=Gt(e.updateTime),i=e.createTime?Gt(e.createTime):pe.min(),a=new Dt({mapValue:{fields:e.fields}}),o=Tt.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function DS(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ue(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(ee(h===void 0||typeof h=="string",58123),Ge.fromBase64String(h||"")):(ee(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Ge.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let h=l.code===void 0?H.UNKNOWN:GI(l.code);return new Z(h,l.message||"")})(a);t=new th(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=oi(r,n.document.name),i=Gt(n.document.updateTime),a=n.document.createTime?Gt(n.document.createTime):pe.min(),o=new Dt({mapValue:{fields:n.document.fields}}),c=Tt.newFoundDocument(s,i,a,o),l=n.targetIds||[],h=n.removedTargetIds||[];t=new Ca(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=oi(r,n.document),i=n.readTime?Gt(n.readTime):pe.min(),a=Tt.newNoDocument(s,i),o=n.removedTargetIds||[];t=new Ca([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=oi(r,n.document),i=n.removedTargetIds||[];t=new Ca([],i,s,null)}else{if(!("filter"in e))return ue(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new jf(s,i),o=n.targetId;t=new eh(o,a)}}return t}function rh(r,e){let t;if(e instanceof Kr)t={update:pw(r,e.key,e.value)};else if(e instanceof _i)t={delete:Ru(r,e.key)};else if(e instanceof In)t={update:pw(r,e.key,e.data),updateMask:RS(e.fieldMask)};else{if(!(e instanceof zl))return ue(16599,{Lt:e.type});t={verify:Ru(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,a){let o=a.transform;if(o instanceof mi)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof jr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof qr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof $r)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof Ci)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof Ei)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw ue(20930,{transform:a.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Ml(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ue(27497)})(r,e.precondition)),t}function Yf(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?Kt.updateTime(Gt(i.updateTime)):i.exists!==void 0?Kt.exists(i.exists):Kt.none()})(e.currentDocument):Kt.none(),n=e.updateTransforms?e.updateTransforms.map(s=>(function(a,o){let c=null;if("setToServerValue"in o)ee(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new mi;else if("appendMissingElements"in o){let h=o.appendMissingElements.values||[];c=new jr(h)}else if("removeAllFromArray"in o){let h=o.removeAllFromArray.values||[];c=new qr(h)}else"increment"in o?c=new $r(a,o.increment):"minimum"in o?c=new Ci(a,o.minimum):"maximum"in o?c=new Ei(a,o.maximum):ue(16584,{proto:o});let l=rt.fromServerFormat(o.fieldPath);return new Rf(l,c)})(r,s)):[];if(e.update){e.update.name;let s=oi(r,e.update.name),i=new Dt({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new Zt(l.map(h=>rt.fromServerFormat(h)))})(e.updateMask);return new In(s,i,a,t,n)}return new Kr(s,i,t,n)}if(e.delete){let s=oi(r,e.delete);return new _i(s,t)}if(e.verify){let s=oi(r,e.verify);return new zl(s,t)}return ue(1463,{proto:e})}function TS(r,e){return r&&r.length>0?(ee(e!==void 0,14353),r.map(t=>(function(s,i){let a=s.updateTime?Gt(s.updateTime):Gt(i);return a.isEqual(pe.min())&&(a=Gt(i)),new Pf(a,s.transformResults||[])})(t,e))):[]}function zI(r,e){return{documents:[$I(r,e.path)]}}function WI(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=$I(r,s);let i=(function(l){if(l.length!==0)return ZI(Oe.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(g){return{field:ha(g.field),direction:AS(g.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=Jf(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function QI(r){let e=KI(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){ee(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let g=XI(d);return g instanceof Oe&&Fm(g)?g.getFilters():[g]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(g=>(function(p){return new yi(Ba(p.field),(function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(g))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let g;return g=typeof d=="object"?d.value:d,aB(g)?null:g})(t.limit));let c=null;t.startAt&&(c=(function(d){let g=!!d.before,w=d.values||[];return new fr(w,g)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let g=!d.before,w=d.values||[];return new fr(w,g)})(t.endAt)),VI(e,s,a,i,o,"F",c,l)}function bS(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ue(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function YI(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function XI(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Ba(t.unaryFilter.field);return ve.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Ba(t.unaryFilter.field);return ve.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Ba(t.unaryFilter.field);return ve.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Ba(t.unaryFilter.field);return ve.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ue(61313);default:return ue(60726)}})(r):r.fieldFilter!==void 0?(function(t){return ve.create(Ba(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ue(58110);default:return ue(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return Oe.create(t.compositeFilter.filters.map(n=>XI(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ue(1026)}})(t.compositeFilter.op))})(r):ue(30097,{filter:r})}function AS(r){return _S[r]}function vS(r){return yS[r]}function SS(r){return wS[r]}function ha(r){return{fieldPath:r.canonicalString()}}function Ba(r){return rt.fromServerFormat(r.fieldPath)}function ZI(r){return r instanceof ve?(function(t){if(t.op==="=="){if(_t(t.value))return{unaryFilter:{field:ha(t.field),op:"IS_NAN"}};if(en(t.value))return{unaryFilter:{field:ha(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(_t(t.value))return{unaryFilter:{field:ha(t.field),op:"IS_NOT_NAN"}};if(en(t.value))return{unaryFilter:{field:ha(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ha(t.field),op:vS(t.op),value:t.value}}})(r):r instanceof Oe?(function(t){let n=t.getFilters().map(s=>ZI(s));return n.length===1?n[0]:{compositeFilter:{op:SS(t.op),filters:n}}})(r):ue(54877,{filter:r})}function RS(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function eD(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function tD(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Pu(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function sh(r){return{stringValue:r}}/**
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
 */function BB(r){return new Kf(r,!0)}/**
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
 */var Oa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var xa=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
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
 */var Hn=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new Z(H.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(Ge.fromBase64String(e),t)}catch(n){throw new Z(H.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(Ge.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(nc(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Hn._jsonSchemaVersion="firestore/bytes/1.0",Hn._jsonSchema={type:et("string",Hn._jsonSchemaVersion),bytes:et("string"),subtype:{...et("number"),optional:!0}};/**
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
 */var La=class{constructor(e){this.stringValue=e,this.value=Ve.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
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
 */var Di=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Z(H.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new rt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function nD(){return new Di(ya)}/**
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
 */var Fa=class{constructor(e){this._methodName=e}};/**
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
 */var ar=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Z(H.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Z(H.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ee(this._lat,e._lat)||Ee(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(nc(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};ar._jsonSchemaVersion="firestore/geoPoint/1.0",ar._jsonSchema={type:et("string",ar._jsonSchemaVersion),latitude:et("number"),longitude:et("number")};/**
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
 */var Ma=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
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
 */var Ti=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};Ti.MAX_KEY_VALUE_INSTANCE=null;/**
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
 */var bi=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};bi.MIN_KEY_VALUE_INSTANCE=null;/**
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
 */var Ct=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ct.UNAUTHENTICATED=new Ct(null),Ct.GOOGLE_CREDENTIALS=new Ct("google-credentials-uid"),Ct.FIRST_PARTY=new Ct("first-party-uid"),Ct.MOCK_USER=new Ct("mock-user");/**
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
 */var cn=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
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
 */var Xf=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ih=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ct.UNAUTHENTICATED))}shutdown(){}};var ah=class{constructor(e){this.Qt=e,this.currentUser=Ct.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new cn;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new cn,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{Q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(Q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new cn)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(Q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(ee(typeof n.accessToken=="string",31837,{Gt:n}),new Xf(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{jt:e}),new Ct(e)}},Zf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=Ct.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},ep=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Zf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Ct.FIRST_PARTY))}shutdown(){}invalidateToken(){}},oh=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},uh=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Qt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){ee(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return Q("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,Q("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{Q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):Q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new oh(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new oh(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function rD(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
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
 */var tp=class{nn(e){}shutdown(){}};/**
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
 */var gw="ConnectivityMonitor",ch=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){Q(gw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){Q(gw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Sl=null;function np(){return Sl===null?Sl=(function(){return 268435456+Math.round(2147483648*Math.random())})():Sl++,"0x"+Sl.toString(16)}/**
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
 */var gf="RestConnection",PS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},rp=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Kl?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=np(),o=this.An(e,t.toUriEncodedString());Q(gf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),h=vs(l);return this.dn(e,o,c,n,h).then(d=>(Q(gf,`Received RPC '${e}' ${a}: `,d),d),d=>{throw ln(gf,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Za})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=PS[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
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
 */var sp=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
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
 */var Pt="WebChannelConnection",au=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},lh=class r extends rp{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Xd();au(e,Yd.STAT_EVENT,t=>{t.stat===ml.PROXY?Q(Pt,"STAT_EVENT: detected buffering proxy"):t.stat===ml.NOPROXY&&Q(Pt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=np();return new Promise((o,c)=>{let l=new Wd;l.setWithCredentials(!0),l.listenOnce(Qd.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Zo.NO_ERROR:let d=l.getResponseJson();Q(Pt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case Zo.TIMEOUT:Q(Pt,`RPC '${e}' ${a} timed out`),c(new Z(H.DEADLINE_EXCEEDED,"Request time out"));break;case Zo.HTTP_ERROR:let g=l.getStatus();if(Q(Pt,`RPC '${e}' ${a} failed with status:`,g,"response text:",l.getResponseText()),g>0){let w=l.getResponseJson();Array.isArray(w)&&(w=w[0]);let p=w?.error;if(p&&p.status&&p.message){let N=(function(z){let te=z.toLowerCase().replace(/_/g,"-");return Object.values(H).indexOf(te)>=0?te:H.UNKNOWN})(p.status);c(new Z(N,p.message))}else c(new Z(H.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new Z(H.UNAVAILABLE,"Connection failed."));break;default:ue(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{Q(Pt,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);Q(Pt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=np(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");Q(Pt,`Creating RPC '${e}' stream ${s}: ${l}`,o);let h=a.createWebChannel(l,o);this.Qn(h);let d=!1,g=!1,w=new sp({mn:p=>{g?Q(Pt,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(Q(Pt,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),Q(Pt,`RPC '${e}' stream ${s} sending:`,p),h.send(p))},pn:()=>h.close()});return au(h,Xi.EventType.OPEN,()=>{g||(Q(Pt,`RPC '${e}' stream ${s} transport opened.`),w.Dn())}),au(h,Xi.EventType.CLOSE,()=>{g||(g=!0,Q(Pt,`RPC '${e}' stream ${s} transport closed`),w.Fn(),this.qn(h))}),au(h,Xi.EventType.ERROR,p=>{g||(g=!0,ln(Pt,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),w.Fn(new Z(H.UNAVAILABLE,"The operation could not be completed")))}),au(h,Xi.EventType.MESSAGE,p=>{if(!g){let N=p.data[0];ee(!!N,16349);let x=N,z=x?.error||x[0]?.error;if(z){Q(Pt,`RPC '${e}' stream ${s} received error:`,z);let te=z.status,Y=(function(fe){let R=tt[fe];if(R!==void 0)return GI(R)})(te),oe=z.message;te==="NOT_FOUND"&&oe.includes("database")&&oe.includes("does not exist")&&oe.includes(this.databaseId.database)&&ln(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Y===void 0&&(Y=H.INTERNAL,oe="Unknown error status: "+te+" with message "+z.message),g=!0,w.Fn(new Z(Y,oe)),h.close()}else Q(Pt,`RPC '${e}' stream ${s} received:`,N),w.On(N)}}),r.Nn(),setTimeout(()=>{w.Cn()},0),w}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Zd()}};/**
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
 */function NS(r){return new lh(r)}lh.Bn=!1;var hh=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&Q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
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
 */var mw="PersistentStream",Bh=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new hh(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===H.RESOURCE_EXHAUSTED?(Ze(t.toString()),Ze("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===H.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new Z(H.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return Q(mw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(Q(mw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},ip=class extends Bh{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=DS(this.serializer,e),n=(function(i){if(!("targetChange"in i))return pe.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?pe.min():a.readTime?Gt(a.readTime):pe.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=Qf(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=rr(c)?{pipelineQuery:YI(i,c)}:Gm(c)?{documents:zI(i,c)}:{query:WI(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=zf(i,a.resumeToken);let l=Jf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(pe.min())>0){o.readTime=ai(i,a.snapshotVersion.toTimestamp());let l=Jf(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=bS(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=Qf(this.serializer),t.removeTarget=e,this.Pr(t)}},ap=class extends Bh{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=TS(e.writeResults,e.commitTime),n=Gt(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=Qf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>rh(this.serializer,n))};this.Pr(t)}};/**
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
 */var op=class{},up=class extends op{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new Z(H.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Wf(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Z(H.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Wf(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Z(H.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function kS(r,e,t,n){return new up(r,e,t,n)}/**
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
 */var OS="ComponentProvider",Cw=new Map;function xS(r,e,t,n,s){return new Tf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,rD(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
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
 */var Ew={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},sD=41943040,$t=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};$t.DEFAULT_COLLECTION_PERCENTILE=10,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,$t.DEFAULT=new $t(sD,$t.DEFAULT_COLLECTION_PERCENTILE,$t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),$t.DISABLED=new $t(-1,0,0);/**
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
 */var Nt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Nt.Lr=-1;/**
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
 */var iD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",dh=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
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
 */async function cs(r){if(r.code!==H.FAILED_PRECONDITION||r.message!==iD)throw r;Q("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var M=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ue(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++o,o===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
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
 */var Xt="SimpleDb",fh=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new ui(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new cn,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new ui(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=Km(n.target.error);this.$r.reject(new ui(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(Q(Xt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new lp(t)}},Jr=class r{static delete(e){return Q(Xt,"Removing database:",e),Ws(JB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Nc())return!1;if(r.Qr())return!0;let e=Ye(),t=r.qr(e),n=0<t&&t<10,s=aD(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(Ye())===12.2&&Ze("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(Q(Xt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new ui(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new Z(H.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new Z(H.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new ui(e,a))},s.onupgradeneeded=i=>{Q(Xt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{Q(Xt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=fh.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),M.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(Q(Xt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function aD(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var cp=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return Ws(this.Yr.delete())}},ui=class extends Z{constructor(e,t){super(H.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function ls(r){return r.name==="IndexedDbTransactionError"}var lp=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(Q(Xt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(Q(Xt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Ws(n)}add(e){return Q(Xt,"ADD",this.store.name,e,e),Ws(this.store.add(e))}get(e){return Ws(this.store.get(e)).next(t=>(t===void 0&&(t=null),Q(Xt,"GET",this.store.name,e,t),t))}delete(e){return Q(Xt,"DELETE",this.store.name,e),Ws(this.store.delete(e))}count(){return Q(Xt,"COUNT",this.store.name),Ws(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new M((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new M((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){Q(Xt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new M((n,s)=>{t.onerror=i=>{let a=Km(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new M((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new cp(o),l=t(o.primaryKey,o.value,c);if(l instanceof M){let h=l.catch(d=>(c.done(),M.reject(d)));n.push(h)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>M.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function Ws(r){return new M((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=Km(n.target.error);t(s)}})}var _w=!1;function Km(r){let e=Jr.qr(Ye());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new Z("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return _w||(_w=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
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
 */var yw="LruGarbageCollector",oD=1048576;function ww([r,e],[t,n]){let s=Ee(r,t);return s===0?Ee(e,n):s}var hp=class{constructor(e){this.ui=e,this.buffer=new Le(ww),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();ww(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},ph=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){Q(yw,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ls(t)?Q(yw,"Ignoring IndexedDB error during garbage collection: ",t):await cs(t)}await this.Ti(3e5)})}},Bp=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return M.resolve(Nt.Lr);let n=new hp(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Q("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(Ew)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(Q("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Ew):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(Q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,o=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),ca()<=Ae.DEBUG&&Q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function uD(r,e){return new Bp(r,e)}/**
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
 */var LS="firestore.googleapis.com",Iw=!0,gh=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Z(H.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=LS,this.ssl=Iw}else this.host=e.host,this.ssl=e.ssl??Iw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=sD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<oD)throw new Z(H.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(aI("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=rD(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new Z(H.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new Z(H.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new Z(H.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new Z(H.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},Jm=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new gh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Z(H.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Z(H.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new gh(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new ih;switch(n.type){case"firstParty":return new ep(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new Z(H.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=Cw.get(t);n&&(Q(OS,"Removing Datastore"),Cw.delete(t),n.terminate())})(this),Promise.resolve()}};/**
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
 */var Ai=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},ct=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new or(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(nc(t,r._jsonSchema))return new r(e,n||null,new se(Se.fromString(t.referencePath)))}};ct._jsonSchemaVersion="firestore/documentReference/1.0",ct._jsonSchema={type:et("string",ct._jsonSchemaVersion),referencePath:et("string")};var or=class r extends Ai{constructor(e,t,n){super(e,t,eo(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ct(this.firestore,null,new se(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function ac(r,e,...t){if(r=ze(r),iI("collection","path",e),r instanceof Jm){let n=Se.fromString(e,...t);return Ky(n),new or(r,null,n)}{if(!(r instanceof ct||r instanceof or))throw new Z(H.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Se.fromString(e,...t));return Ky(n),new or(r.firestore,null,n)}}function Li(r,e,...t){if(r=ze(r),arguments.length===1&&(e=Ea.newId()),iI("doc","path",e),r instanceof Jm){let n=Se.fromString(e,...t);return $y(n),new ct(r,null,new se(n))}{if(!(r instanceof ct||r instanceof or))throw new Z(H.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Se.fromString(e,...t));return $y(n),new ct(r.firestore,r instanceof or?r.converter:null,new se(n))}}/**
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
 */var Va=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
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
 */var nn=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(nc(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new Z(H.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};nn._jsonSchemaVersion="firestore/vectorValue/1.0",nn._jsonSchema={type:et("string",nn._jsonSchemaVersion),vectorValues:et("object")};/**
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
 */var FS=/^__.*__$/,dp=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new In(e,this.data,this.fieldMask,t,this.fieldTransforms):new Kr(e,this.data,t,this.fieldTransforms)}},mh=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new In(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function cD(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ue(40011,{dataSource:r})}}var fp=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Eh(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(cD(this.dataSource)&&FS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},pp=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||BB(e)}createContext(e,t,n,s=!1){return new fp({dataSource:e,methodName:t,targetDoc:n,path:rt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function zm(r){let e=r._freezeSettings(),t=BB(r._databaseId);return new pp(r._databaseId,!!e.ignoreUndefinedProperties,t)}function lD(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Wm("Data must be an object, but it was:",a,n);let o=fD(n,a),c,l;if(i.merge)c=new Zt(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let d of i.mergeFields){let g=pr(e,d,t);if(!a.contains(g))throw new Z(H.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);mD(h,g)||h.push(g)}c=new Zt(h),l=a.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,l=a.fieldTransforms;return new dp(new Dt(o),c,l)}var Ch=class r extends Fa{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function hD(r,e,t,n){let s=r.createContext(1,e,t);Wm("Data must be an object, but it was:",s,n);let i=[],a=Dt.empty();os(n,(c,l)=>{let h=Qm(e,c,t);l=ze(l);let d=s.childContextForFieldPath(h);if(l instanceof Ch)i.push(h);else{let g=zr(l,d);g!=null&&(i.push(h),a.set(h,g))}});let o=new Zt(i);return new mh(a,o,s.fieldTransforms)}function BD(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[pr(e,n,t)],c=[s];if(i.length%2!=0)throw new Z(H.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)o.push(pr(e,i[g])),c.push(i[g+1]);let l=[],h=Dt.empty();for(let g=o.length-1;g>=0;--g)if(!mD(l,o[g])){let w=o[g],p=c[g];p=ze(p);let N=a.childContextForFieldPath(w);if(p instanceof Ch)l.push(w);else{let x=zr(p,N);x!=null&&(l.push(w),h.set(w,x))}}let d=new Zt(l);return new mh(h,d,a.fieldTransforms)}function dD(r,e,t,n=!1){return zr(t,r.createContext(n?4:3,e))}function zr(r,e,t){if(gD(r=ze(r)))return Wm("Unsupported field value:",e,r),fD(r,e);if(r instanceof Fa)return(function(s,i){if(!cD(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=zr(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=ze(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return cB(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=He.fromDate(s);return{timestampValue:ai(i.serializer,o)}}if(s instanceof He){let o=new He(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ai(i.serializer,o)}}if(pD(s)){let o=He.fromInstant(s),c=new He(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:ai(i.serializer,c)}}if(s instanceof ar)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Hn)return s.subtype===0?{bytesValue:zf(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[ba]:{bytesValue:zf(c,Ge.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof ct){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:$m(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof nn)return(function(c,l){let h=c instanceof nn?c.toArray():c;return{mapValue:{fields:{[oB]:{stringValue:uB},[fi]:{arrayValue:{values:h.map(g=>{if(typeof g!="number")throw l.createError("VectorValues must only contain numeric values.");return Lm(l.serializer,g)})}}}}}})(s,i);if(s instanceof Va)return(function(c){return{mapValue:{fields:{[Fn]:{mapValue:{fields:{[Da]:{stringValue:c.pattern},[Ta]:{stringValue:c.options}}}}}}}})(s);if(s instanceof Oa)return(function(c){return{mapValue:{fields:{[pi]:{stringValue:c.value}}}}})(s);if(s instanceof Ma)return(function(c){return{mapValue:{fields:{[us]:ga(c.value)}}}})(s);if(s instanceof La)return(function(c){return{mapValue:{fields:{[hr]:{stringValue:c.stringValue}}}}})(s);if(s instanceof xa)return(function(c){return{mapValue:{fields:{[ir]:{mapValue:{fields:{[Iu]:ga(c.seconds),[Du]:ga(c.increment)}}}}}}})(s);if(s instanceof bi)return(function(){return{mapValue:{fields:{[km]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof Ti)return(function(){return{mapValue:{fields:{[sc]:{nullValue:"NULL_VALUE"}}}}})();if(tD(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${tc(s)}`)})(r,e)}function fD(r,e){let t={};return sI(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):os(r,(n,s)=>{let i=zr(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function pD(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function gD(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof He||r instanceof ar||r instanceof Hn||r instanceof ct||r instanceof Fa||r instanceof nn||r instanceof bi||r instanceof Ti||r instanceof Ma||r instanceof La||r instanceof Va||r instanceof Oa||r instanceof xa||pD(r)||tD(r))}function Wm(r,e,t){if(!gD(t)||!ec(t)){let n=tc(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function pr(r,e,t){if((e=ze(e))instanceof Di)return e._internalPath;if(typeof e=="string")return Qm(r,e);throw Eh("Field path arguments must be of type string or ",r,!1,void 0,t)}var MS=new RegExp("[~\\*/\\[\\]]");function Qm(r,e,t){if(e.search(MS)>=0)throw Eh(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Di(...e.split("."))._internalPath}catch{throw Eh(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Eh(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new Z(H.INVALID_ARGUMENT,o+r+c)}function mD(r,e){return r.some(t=>t.isEqual(e))}function VS(r){return typeof r._readUserData=="function"}/**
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
 */var xt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=Dt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&ec(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=zr(a,t)??void 0),o&&n.set(rt.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(rI(n,(a,o)=>[rt.fromServerFormat(o),a!==void 0?zr(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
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
 */function GS(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!ec(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function CD(r){return new nn(r)}/**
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
 */function ne(r){let e;return r instanceof jn?r:(e=ec(r)?jS(r):r instanceof Array?qS(r):ED(r,void 0),e)}function mf(r){if(r instanceof jn)return r;if(r instanceof nn)return Nu(r);if(Array.isArray(r))return Nu(CD(r));throw new Error("Unsupported value: "+typeof r)}function dB(r){return dI(r)?US(r):ne(r)}var jn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new j("add",[this,ne(e)],"add")}asBoolean(){if(this instanceof Qr)return this;if(this instanceof vi)return new yh(this);if(this instanceof Wr)return new Cp(this);if(this instanceof j)return new _h(this);throw new Z("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new j("subtract",[this,ne(e)],"subtract")}multiply(e){return new j("multiply",[this,ne(e)],"multiply")}divide(e){return new j("divide",[this,ne(e)],"divide")}mod(e){return new j("mod",[this,ne(e)],"mod")}equal(e){return new j("equal",[this,ne(e)],"equal").asBoolean()}notEqual(e){return new j("not_equal",[this,ne(e)],"notEqual").asBoolean()}lessThan(e){return new j("less_than",[this,ne(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new j("less_than_or_equal",[this,ne(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new j("greater_than",[this,ne(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new j("greater_than_or_equal",[this,ne(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>ne(s));return new j("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new j("array_contains",[this,ne(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new ti(e.map(ne),"arrayContainsAll"):e;return new j("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new ti(e.map(ne),"arrayContainsAny"):e;return new j("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new j("array_reverse",[this])}arrayLength(){return new j("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new ti(e.map(ne),"equalAny"):e;return new j("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new ti(e.map(ne),"notEqualAny"):e;return new j("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new j("exists",[this],"exists").asBoolean()}charLength(){return new j("char_length",[this],"charLength")}like(e){return new j("like",[this,ne(e)],"like").asBoolean()}regexContains(e){return new j("regex_contains",[this,ne(e)],"regexContains").asBoolean()}regexFind(e){return new j("regex_find",[this,ne(e)],"regexFind")}regexFindAll(e){return new j("regex_find_all",[this,ne(e)],"regexFindAll")}regexMatch(e){return new j("regex_match",[this,ne(e)],"regexMatch").asBoolean()}stringContains(e){return new j("string_contains",[this,ne(e)],"stringContains").asBoolean()}startsWith(e){return new j("starts_with",[this,ne(e)],"startsWith").asBoolean()}endsWith(e){return new j("ends_with",[this,ne(e)],"endsWith").asBoolean()}toLower(){return new j("to_lower",[this],"toLower")}toUpper(){return new j("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(ne(e)),new j("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(ne(e)),new j("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(ne(e)),new j("rtrim",t,"rtrim")}type(){return new j("type",[this])}isType(e){return new j("is_type",[this,Nu(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(ne);return new j("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new j("string_index_of",[this,ne(e)],"stringIndexOf")}stringRepeat(e){return new j("string_repeat",[this,ne(e)],"stringRepeat")}stringReplaceAll(e,t){return new j("string_replace_all",[this,ne(e),ne(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new j("string_replace_one",[this,ne(e),ne(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(ne);return new j("concat",[this,...n],"concat")}reverse(){return new j("reverse",[this],"reverse")}arrayFilter(e,t){return new j("array_filter",[this,ne(e),t],"arrayFilter")}arrayTransform(e,t){return new j("array_transform",[this,ne(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new j("array_transform",[this,ne(e),ne(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,ne(e)];return t!==void 0&&n.push(ne(t)),new j("array_slice",n,"arraySlice")}arrayFirst(){return new j("array_first",[this],"arrayFirst")}arrayFirstN(e){return new j("array_first_n",[this,ne(e)],"arrayFirstN")}arrayLast(){return new j("array_last",[this],"arrayLast")}arrayLastN(e){return new j("array_last_n",[this,ne(e)],"arrayLastN")}arrayMaximum(){return new j("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new j("maximum_n",[this,ne(e)],"arrayMaximumN")}arrayMinimum(){return new j("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new j("minimum_n",[this,ne(e)],"arrayMinimumN")}arrayIndexOf(e){return new j("array_index_of",[this,ne(e),ne("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new j("array_index_of",[this,ne(e),ne("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new j("array_index_of_all",[this,ne(e)],"arrayIndexOfAll")}byteLength(){return new j("byte_length",[this],"byteLength")}ceil(){return new j("ceil",[this])}floor(){return new j("floor",[this])}abs(){return new j("abs",[this])}exp(){return new j("exp",[this])}mapGet(e){return new j("map_get",[this,Nu(e)],"mapGet")}mapSet(e,t,...n){let s=[this,ne(e),ne(t),...n.map(ne)];return new j("map_set",s,"mapSet")}mapKeys(){return new j("map_keys",[this],"mapKeys")}mapValues(){return new j("map_values",[this],"mapValues")}mapEntries(){return new j("map_entries",[this],"mapEntries")}getField(e){return new j("get_field",[this,ne(e)],"get_field")}count(){return Yt._create("count",[this],"count")}sum(){return Yt._create("sum",[this],"sum")}average(){return Yt._create("average",[this],"average")}minimum(){return Yt._create("minimum",[this],"minimum")}maximum(){return Yt._create("maximum",[this],"maximum")}first(){return Yt._create("first",[this],"first")}last(){return Yt._create("last",[this],"last")}arrayAgg(){return Yt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Yt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Yt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new j("maximum",[this,...n.map(ne)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new j("minimum",[this,...n.map(ne)],"minimum")}vectorLength(){return new j("vector_length",[this],"vectorLength")}cosineDistance(e){return new j("cosine_distance",[this,mf(e)],"cosineDistance")}dotProduct(e){return new j("dot_product",[this,mf(e)],"dotProduct")}euclideanDistance(e){return new j("euclidean_distance",[this,mf(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new j("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new j("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new j("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new j("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new j("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new j("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new j("timestamp_add",[this,ne(e),ne(t)],"timestampAdd")}timestampSubtract(e,t){return new j("timestamp_subtract",[this,ne(e),ne(t)],"timestampSubtract")}timestampDiff(e,t){return new j("timestamp_diff",[this,dB(e),ne(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,ne(e)];return t&&n.push(ne(t)),new j("timestamp_extract",n,"timestampExtract")}documentId(){return new j("document_id",[this],"documentId")}parent(){return new j("parent",[this],"parent")}substring(e,t){let n=ne(e);return new j("substring",t===void 0?[this,n]:[this,n,ne(t)],"substring")}arrayGet(e){return new j("array_get",[this,ne(e)],"arrayGet")}isError(){return new j("is_error",[this],"isError").asBoolean()}ifError(e){let t=new j("if_error",[this,ne(e)],"ifError");return e instanceof Qr?t.asBoolean():t}isAbsent(){return new j("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new j("map_remove",[this,ne(e)],"mapRemove")}mapMerge(e,...t){let n=ne(e),s=t.map(ne);return new j("map_merge",[this,n,...s],"mapMerge")}pow(e){return new j("pow",[this,ne(e)])}trunc(e){return e===void 0?new j("trunc",[this]):new j("trunc",[this,ne(e)],"trunc")}round(e){return e===void 0?new j("round",[this]):new j("round",[this,ne(e)],"round")}collectionId(){return new j("collection_id",[this])}length(){return new j("length",[this])}ln(){return new j("ln",[this])}sqrt(){return new j("sqrt",[this])}stringReverse(){return new j("string_reverse",[this])}ifAbsent(e){return new j("if_absent",[this,ne(e)],"ifAbsent")}ifNull(e){return new j("if_null",[this,ne(e)],"ifNull")}coalesce(e,...t){return new j("coalesce",[this,ne(e),...t.map(ne)],"coalesce")}join(e){return new j("join",[this,ne(e)],"join")}log10(){return new j("log10",[this])}arraySum(){return new j("sum",[this])}split(e){return new j("split",[this,ne(e)])}timestampTruncate(e,t){let n=[this,ne(e)];return t&&n.push(ne(t)),new j("timestamp_trunc",n)}ascending(){return $S(this)}descending(){return KS(this)}as(e){return new mp(this,e,"as")}},Yt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new gp(this,e,"as")}over(e){return new _p(this.name,this.params,new Ep(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},gp=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},mp=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},ti=class extends jn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Wr=class extends jn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new j("geo_distance",[this,ne(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function US(r){return HS(r,"field")}function HS(r,e){return new Wr(typeof r=="string"?ya===r?nD()._internalPath:pr("field",r):r._internalPath,e)}var vi=class r extends jn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return ee(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,GS(this._protoValue)||(this._protoValue=zr(this.value,e))}};function Nu(r,e){return ED(r,"constant")}function ED(r,e){let t=new vi(r,e);return typeof r=="boolean"?new yh(t):t}var j=class extends jn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new xt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Qr=class r extends jn{get _methodName(){return this._expr._methodName}countIf(){return Yt._create("count_if",[this],"countIf")}not(){return new j("not",[this],"not").asBoolean()}conditional(e,t){return new j("conditional",[this,e,t],"conditional")}ifError(e){let t=ne(e),n=new j("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},_h=class extends Qr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},yh=class extends Qr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},Cp=class extends Qr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function jS(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Nu(n)),t.push(ne(s))}return new j("map",t,"map")}function qS(r){return(function(t,n){return new j("array",t.map(s=>ne(s)),n)})(r,"array")}function $S(r){return new ku(dB(r),"ascending","ascending")}function KS(r){return new ku(dB(r),"descending","descending")}var ku=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:sh(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function Cf(r){return r instanceof jn}var Ep=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(dB),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(Cf(t.preceding)&&t.preceding._readUserData(e),Cf(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=sh(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return cB(e,t);if(dI(t))return sh(t);if(Cf(t))return t._toProto(e);throw new Z("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},_p=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new yp(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},yp=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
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
 */var Ut=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},wh=class extends Ut{get _name(){return"add_fields"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.fields)]}}_readUserData(e){super._readUserData(e),Xr(this.fields,e)}};var Ih=class extends Ut{get _name(){return"aggregate"}get _optionsUtil(){return new xt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.accumulators),Pu(e,this.groups)]}}_readUserData(e){super._readUserData(e),Xr(this.groups,e),Xr(this.accumulators,e)}},Dh=class extends Ut{get _name(){return"distinct"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.groups)]}}_readUserData(e){super._readUserData(e),Xr(this.groups,e)}},Si=class extends Ut{get _name(){return"collection"}get _optionsUtil(){return new xt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=JS(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ri=class extends Ut{get _name(){return"collection_group"}get _optionsUtil(){return new xt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Ga=class extends Ut{get _name(){return"database"}get _optionsUtil(){return new xt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Ua=class extends Ut{get _name(){return"documents"}get _optionsUtil(){return new xt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new Z(H.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new Z(H.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Ha=class extends Ut{get _name(){return"where"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Xr(this.condition,e)}};var Yr=class extends Ut{get _name(){return"limit"}get _optionsUtil(){return new xt({})}constructor(e,t){ee(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[cB(e,this.limit)]}}},Th=class extends Ut{get _name(){return"offset"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[cB(e,this.offset)]}}},wp=class extends Ut{get _name(){return"select"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Pu(e,this.selections)]}}_readUserData(e){super._readUserData(e),Xr(this.selections,e)}},ja=class extends Ut{get _name(){return"sort"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Xr(this.orderings,e)}};var Ip=class r extends Ut{get _name(){return"replace_with"}get _optionsUtil(){return new xt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),sh(r.Si)]}}_readUserData(e){super._readUserData(e),Xr(this.map,e)}};Ip.Si="full_replace";function JS(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function Xr(r,e){return VS(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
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
var It=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return oc(this)}getPipelineCollectionGroup(){return Ym(this)}getPipelineCollectionId(){return _D(this)}getPipelineDocuments(){return bh(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==Dh.name&&s._name!==Ih.name||(n="keyless"),s._name===wp.name&&n==="exact"&&(n="augmented"),s._name===wh.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return ur(this)}};function ur(r){let e=r.stages[0];return e instanceof Si||e instanceof Ri||e instanceof Ga||e instanceof Ua?e._name:"unknown"}function oc(r){if(ur(r)==="collection")return r.stages[0].gi}function Ym(r){if(ur(r)==="collection_group")return r.stages[0].collectionId}function _D(r){switch(ur(r)){case"collection":return Se.fromString(oc(r)).lastSegment();case"collection_group":return Ym(r);default:return}}function bh(r){if(ur(r)==="documents")return r.stages[0].yi}var k=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Br)}static newValue(e){return en(e)?new r("NULL",Br):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):Mn(e)?new r("INT",e):Vn(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):Hr(e)?new r("ARRAY",e):vf(e)?new r("VECTOR",e):si(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function gu(r){if(!r.Li())return r.value}function yD(r){return r instanceof Qr?r._expr:r}function me(r){if((r=yD(r))instanceof Wr)return new Dp(r);if(r instanceof vi)return new Tp(r);if(r instanceof ti)return new bp(r);if(r instanceof j){if(r.name==="add")return new Ap(r);if(r.name==="subtract")return new vp(r);if(r.name==="multiply")return new Sp(r);if(r.name==="divide")return new Rp(r);if(r.name==="mod")return new Pp(r);if(r.name==="and")return new Np(r);if(r.name==="equal")return new $p(r);if(r.name==="not_equal")return new Kp(r);if(r.name==="less_than")return new Jp(r);if(r.name==="less_than_or_equal")return new zp(r);if(r.name==="greater_than")return new Wp(r);if(r.name==="greater_than_or_equal")return new Qp(r);if(r.name==="array_concat")return new Yp(r);if(r.name==="array_reverse")return new Xp(r);if(r.name==="array_contains")return new Zp(r);if(r.name==="array_contains_all")return new eg(r);if(r.name==="array_contains_any")return new tg(r);if(r.name==="array_length")return new ng(r);if(r.name==="array_element")return new rg(r);if(r.name==="equal_any")return new Ah(r);if(r.name==="not_equal_any")return new xp(r);if(r.name==="is_nan")return new Lp(r);if(r.name==="is_not_nan")return new Fp(r);if(r.name==="is_null")return new Mp(r);if(r.name==="is_not_null")return new Vp(r);if(r.name==="is_error")return new Gp(r);if(r.name==="exists")return new Up(r);if(r.name==="not")return new qa(r);if(r.name==="or")return new kp(r);if(r.name==="xor")return new Op(r);if(r.name==="conditional")return new Hp(r);if(r.name==="maximum")return new jp(r);if(r.name==="minimum")return new qp(r);if(r.name==="reverse")return new sg(r);if(r.name==="replace_first")return new ig(r);if(r.name==="replace_all")return new ag(r);if(r.name==="char_length")return new og(r);if(r.name==="byte_length")return new ug(r);if(r.name==="like")return new cg(r);if(r.name==="regex_contains")return new lg(r);if(r.name==="regex_match")return new hg(r);if(r.name==="string_contains")return new Bg(r);if(r.name==="starts_with")return new dg(r);if(r.name==="ends_with")return new fg(r);if(r.name==="to_lower")return new pg(r);if(r.name==="to_upper")return new gg(r);if(r.name==="trim")return new mg(r);if(r.name==="string_concat")return new Cg(r);if(r.name==="map_get")return new Eg(r);if(r.name==="cosine_distance")return new _g(r);if(r.name==="dot_product")return new yg(r);if(r.name==="euclidean_distance")return new wg(r);if(r.name==="vector_length")return new Ig(r);if(r.name==="unix_micros_to_timestamp")return new Dg(r);if(r.name==="timestamp_to_unix_micros")return new Ag(r);if(r.name==="unix_millis_to_timestamp")return new Tg(r);if(r.name==="timestamp_to_unix_millis")return new vg(r);if(r.name==="unix_seconds_to_timestamp")return new bg(r);if(r.name==="timestamp_to_unix_seconds")return new Sg(r);if(r.name==="timestamp_add")return new Rg(r);if(r.name==="timestamp_subtract")return new Pg(r)}throw new Error(`Unknown Expr : ${r}`)}var Dp=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===ya)return k.newValue({referenceValue:Ru(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return k.newValue({timestampValue:Ml(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return k.newValue({timestampValue:Ml(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?iB(n)?k.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Ml(i.serializer,pe.fromTimestamp(wa(a)))};if(i.serverTimestampBehavior==="previous"){let o=rc(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):k.newValue(n):k.Ni()}},Tp=class{constructor(e){this.expr=e}evaluate(e,t){return k.newValue(this.expr._getValue())}},bp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>me(s).evaluate(e,t));return n.some(s=>s.Li())?k.Mi():k.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function bt(r){return Vn(r)?Number(r.doubleValue):Number(r.integerValue)}function qn(r){return BigInt(r.integerValue)}var zS=BigInt("0x7fffffffffffffff"),WS=-BigInt("0x8000000000000000"),Pi=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length>=2,24778);let n=me(this.expr.params[0]).evaluate(e,t),s=me(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=me(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return k.Mi();if(e.$i()||t.$i())return k.Bi();let n=e.value,s=t.value;if(!Vn(n)&&!Mn(n)||!Vn(s)&&!Mn(s))return k.Mi();if(Vn(n)||Vn(s)){let i=this.ki(n,s);return i?k.newValue(i):k.Mi()}if(Mn(n)&&Mn(s)){let i=this.Qi(n,s);return i===void 0?k.Mi():typeof i=="number"?k.newValue({doubleValue:i}):i<WS||i>zS?k.Mi():k.newValue({integerValue:`${i}`})}return k.Mi()}};function gr(r,e){return st(r)!==st(e)?"TYPE_MISMATCH":_t(r)||_t(e)?"NOT_EQ":en(r)&&en(e)?"EQ":en(r)||en(e)?"NULL":Hr(r)&&Hr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(gr(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:ue(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):vf(r)&&vf(e)||si(r)&&si(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(di(i)!==di(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(gr(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return hn(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var Ap=class extends Pi{Qi(e,t){return qn(e)+qn(t)}ki(e,t){return{doubleValue:bt(e)+bt(t)}}},vp=class extends Pi{constructor(e){super(e),this.expr=e}Qi(e,t){return qn(e)-qn(t)}ki(e,t){return{doubleValue:bt(e)-bt(t)}}},Sp=class extends Pi{constructor(e){super(e),this.expr=e}Qi(e,t){return qn(e)*qn(t)}ki(e,t){return{doubleValue:bt(e)*bt(t)}}},Rp=class extends Pi{constructor(e){super(e),this.expr=e}Qi(e,t){let n=qn(t);if(n!==BigInt(0))return qn(e)/n}ki(e,t){let n=bt(t);return n===0?{doubleValue:Ia(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:bt(e)/n}}},Pp=class extends Pi{constructor(e){super(e),this.expr=e}Qi(e,t){let n=qn(t);if(n!==BigInt(0))return qn(e)%n}ki(e,t){let n=bt(t);if(n!==0)return{doubleValue:bt(e)%n}}},Np=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=me(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return k.newValue(Et);break;case"NULL":s=!0;break;default:n=!0}}return n?k.Mi():s?k.Bi():k.newValue(Jt)}},qa=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,9634);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return k.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return k.Bi();default:return k.Mi()}}},kp=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=me(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return k.newValue(Jt);break;case"NULL":s=!0;break;default:n=!0}}return n?k.Mi():s?k.Bi():k.newValue(Et)}},Op=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=me(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return k.Mi()}}return s?k.Bi():k.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},Ah=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,55094);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return k.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();for(let a of i.value?.arrayValue?.values??[])switch(en(s.value)&&en(a)?"EQ":gr(s.value,a)){case"EQ":return k.newValue(Jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ue(44608,{value:s.value,candidate:a})}return n?k.Bi():k.newValue(Et)}},xp=class{constructor(e){this.expr=e}evaluate(e,t){return new qa(new j("not",[new j("equal_any",this.expr.params)])).evaluate(e,t)}},Lp=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,23322);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return k.newValue(Et);case"DOUBLE":return k.newValue({booleanValue:isNaN(bt(n.value))});case"NULL":return k.Bi();default:return k.Mi()}}},Fp=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,50406),new qa(new j("not",[new j("is_nan",this.expr.params)])).evaluate(e,t)}},Mp=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,23123),me(this.expr.params[0]).evaluate(e,t).type){case"NULL":return k.newValue(Jt);case"UNSET":case"ERROR":return k.Mi();default:return k.newValue(Et)}}},Vp=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,23167),new qa(new j("not",[new j("is_null",this.expr.params)])).evaluate(e,t)}},Gp=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===1,5228),me(this.expr.params[0]).evaluate(e,t).type==="ERROR"?k.newValue(Jt):k.newValue(Et)}},Up=class{constructor(e){this.expr=e}evaluate(e,t){switch(ee(this.expr.params.length===1,6877),me(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return k.Mi();case"UNSET":return k.newValue(Et);default:return k.newValue(Jt)}}},Hp=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,11706);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?me(this.expr.params[1]).evaluate(e,t):me(this.expr.params[2]).evaluate(e,t);case"NULL":return me(this.expr.params[2]).evaluate(e,t);default:return k.Mi()}}},jp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>me(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ot(i.value,s.value)>0?i:s}return s===void 0?k.Bi():s}},qp=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>me(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ot(i.value,s.value)<0?i:s}return s===void 0?k.Bi():s}},Zr=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return k.Mi()}let s=me(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return k.Mi()}return this.Wi(n,s)}},$p=class extends Zr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return k.newValue(Jt);if(e.$i()||t.$i()||_t(e.value)||_t(t.value)||st(e.value)!==st(t.value))return k.newValue(Et);switch(gr(e.value,t.value)){case"EQ":return k.newValue(Jt);case"NOT_EQ":return k.newValue(Et);case"NULL":return k.Bi();default:ue(44615,{left:e,right:t})}}},Kp=class extends Zr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(gr(e.value,t.value)){case"EQ":return k.newValue(Et);case"NOT_EQ":case"TYPE_MISMATCH":return k.newValue(Jt);case"NULL":return k.Bi();default:ue(44614,{left:e,right:t})}}},Jp=class extends Zr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?k.newValue(Et):k.newValue({booleanValue:Ot(e.value,t.value)<0})}},zp=class extends Zr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?k.newValue(Et):gr(e.value,t.value)==="EQ"?k.newValue(Jt):k.newValue({booleanValue:Ot(e.value,t.value)<0})}},Wp=class extends Zr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?k.newValue(Et):k.newValue({booleanValue:Ot(e.value,t.value)>0})}},Qp=class extends Zr{constructor(e){super(e),this.expr=e}Wi(e,t){return st(e.value)!==st(t.value)||_t(e.value)||_t(t.value)?k.newValue(Et):gr(e.value,t.value)==="EQ"?k.newValue(Jt):k.newValue({booleanValue:Ot(e.value,t.value)>0})}},Yp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Xp=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,216);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return k.newValue({arrayValue:{values:[...s].reverse()}})}default:return k.Mi()}}},Zp=class{constructor(e){this.expr=e}evaluate(e,t){return ee(this.expr.params.length===2,52884),new Ah(new j("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},eg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,1392);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of o){switch(en(c)&&en(h)?"EQ":gr(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ue(44613,{value:h,search:c})}if(l)break}if(!l)return k.newValue(Et)}return k.newValue(Jt)}},tg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,2680);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(en(c)&&en(l)?"EQ":gr(c,l)){case"EQ":return k.newValue(Jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:ue(60403,{value:c,search:l})}return n?k.Bi():k.newValue(Et)}},ng=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,38605);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"ARRAY":return k.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return k.Mi()}}},rg=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},sg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1508);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Ge.fromBase64String(s).toUint8Array();return i.reverse(),k.newValue({bytesValue:Ge.fromUint8Array(i).toBase64()})}return k.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return k.newValue({stringValue:a.join("")})}default:return k.Mi()}}},ig=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},ag=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},og=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,19400);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return k.Bi();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?k.Mi():k.newValue({integerValue:s})}default:return k.Mi()}}},ug=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,8486);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?k.newValue({integerValue:Ge.fromBase64String(s).toUint8Array().length}):k.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?k.Mi():k.newValue({integerValue:s})}case"NULL":return k.Bi();default:return k.Mi()}}},es=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return k.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return k.Mi()}return n?k.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},cg=class extends es{Gi(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=Al.compile(n);return k.newValue({booleanValue:s.matches(e)})}catch(n){return ln(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),k.Mi()}}},lg=class extends es{Gi(e,t){try{let n=Al.compile(t);return k.newValue({booleanValue:n.test(e)})}catch{return ln(`Invalid regex pattern found in regex_contains: ${t}, returning error`),k.Mi()}}},hg=class extends es{Gi(e,t){try{return k.newValue({booleanValue:Al.compile(t).matches(e)})}catch{return ln(`Invalid regex pattern found in regex_match: ${t}, returning error`),k.Mi()}}},Bg=class extends es{Gi(e,t){return k.newValue({booleanValue:e.includes(t)})}},dg=class extends es{Gi(e,t){return k.newValue({booleanValue:e.startsWith(t)})}},fg=class extends es{Gi(e,t){return k.newValue({booleanValue:e.endsWith(t)})}},pg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,29079);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return k.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return k.Bi();default:return k.Mi()}}},gg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,60487);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return k.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return k.Bi();default:return k.Mi()}}},mg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,28544);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return k.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return k.Bi();default:return k.Mi()}}},Cg=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>me(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return k.Mi()}return i?k.Bi():k.newValue({stringValue:s})}},Eg=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,4483);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return k.Ni();case"MAP":break;default:return k.Mi()}let s=me(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return k.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?k.Ni():k.newValue(i)}},Ou=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return k.Mi()}let i=me(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let a=Sf(s.value),o=Sf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return k.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?k.Mi():k.newValue({doubleValue:c})}},_g=class extends Ou{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!dr(n[l])||!dr(s[l]))return;let h=bt(n[l]),d=bt(s[l]);i+=h*d,a+=h*h,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},yg=class extends Ou{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!dr(n[a])||!dr(s[a]))return;i+=bt(n[a])*bt(s[a])}return i}},wg=class extends Ou{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!dr(n[a])||!dr(s[a]))return;let o=bt(n[a]),c=bt(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},Ig=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,39044);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Sf(n.value);return k.newValue({integerValue:s?.values?.length??0})}case"NULL":return k.Bi();default:return k.Mi()}}},xu=BigInt(-62135596800),Lu=BigInt(253402300799),vh=BigInt(1e3),Mr=BigInt(1e6),QS=xu*vh,YS=Lu*vh+BigInt(999),XS=xu*Mr,ZS=Lu*Mr+BigInt(999999);function Xm(r){return r>=XS&&r<=ZS}function wD(r){return r>=xu&&r<=Lu}function Fu(r,e){let t=BigInt(r);return!(t<xu||t>Lu)&&!(e<0||e>=1e9)&&(t!==xu||e===0)&&!(t===Lu&&e>999999999)}function ID(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Zm(r){return BigInt(r.seconds)*Mr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Mu=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return k.Bi();default:return k.Mi()}}},Dg=class extends Mu{toTimestamp(e){if(!Xm(e))return k.Mi();let t=Number(e/Mr),n=Number(e%Mr*BigInt(1e3)),s=ID(t,n);return t=s.seconds,n=s.nanos,Fu(t,n)?k.newValue({timestampValue:{seconds:t,nanos:n}}):k.Mi()}},Tg=class extends Mu{toTimestamp(e){if(!(function(a){return a>=QS&&a<=YS})(e))return k.Mi();let t=Number(e/vh),n=Number(e%vh*BigInt(1e6)),s=ID(t,n);return t=s.seconds,n=s.nanos,Fu(t,n)?k.newValue({timestampValue:{seconds:t,nanos:n}}):k.Mi()}},bg=class extends Mu{toTimestamp(e){if(!wD(e))return k.Mi();let t=Number(e);return k.newValue({timestampValue:{seconds:t,nanos:0}})}},Vu=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=me(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return k.Bi();default:return k.Mi()}let s=qm(n.value.timestampValue);return Fu(s.seconds,s.nanoseconds)?this.zi(s):k.Mi()}},Ag=class extends Vu{zi(e){let t=Zm(e);return Xm(t)?k.newValue({integerValue:`${t.toString()}`}):k.Mi()}},vg=class extends Vu{zi(e){let t=Zm(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?k.newValue({integerValue:n.toString()}):k.newValue({integerValue:(n-BigInt(1)).toString()})}},Sg=class extends Vu{zi(e){let t=BigInt(e.seconds);return wD(t)?k.newValue({integerValue:t.toString()}):k.Mi()}},Sh=class{constructor(e){this.expr=e}evaluate(e,t){ee(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=me(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return k.Mi()}let i=me(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(te){switch(te){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return k.Mi();break;case"NULL":n=!0;break;default:return k.Mi()}let o=me(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return k.Mi()}if(n)return k.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return k.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return k.Mi()}catch(z){return ln(`Error during timestamp arithmetic: ${z}`),k.Mi()}let h=qm(s.value.timestampValue);if(!Fu(h.seconds,h.nanoseconds))return k.Mi();let d=Zm(h),g=this.Ji(d,l);if(!Xm(g))return k.Mi();let w=Number(g/Mr),p=g%Mr,N=Number((p<0?p+Mr:p)*BigInt(1e3)),x=p<0?w-1:w;return Fu(x,N)?k.newValue({timestampValue:{seconds:x,nanos:N}}):k.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},Rg=class extends Sh{Ji(e,t){return e+t}},Pg=class extends Sh{Ji(e,t){return e-t}};/**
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
 */function Gu(r){if((r=yD(r))instanceof Wr)return`fld(${r.fieldName})`;if(r instanceof vi)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof ct?`ref(${t.path})`:t instanceof nn?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof j)return`fn(${r.name},[${r.params.map(Gu).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Gu).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function eR(r){if(r instanceof wh)return`${r._name}(${Rl(r.fields)})`;if(r instanceof Ih){let e=`${r._name}(${Rl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Rl(r.groups)})`),e}if(r instanceof Dh)return`${r._name}(${Rl(r.groups)})`;if(r instanceof Si)return`${r._name}(${r.gi})`;if(r instanceof Ri)return`${r._name}(${r.collectionId})`;if(r instanceof Ga)return`${r._name}()`;if(r instanceof Ua)return`${r._name}(${r.yi.sort()})`;if(r instanceof Ha)return`${r._name}(${Gu(r.condition)})`;if(r instanceof Yr)return`${r._name}(${r.limit})`;if(r instanceof ja)return`${r._name}(${(function(t){return t.map(n=>`${Gu(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Rl(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Gu(t)}`).join(",")}`}function cr(r){return r.stages.map(e=>eR(e)).join("|")}function DD(r,e){return cr(r)===cr(e)}function Qe(r){return r instanceof It}function Dw(r){return Qe(r)?cr(r):fu(r)}function TD(r){return Qe(r)?cr(r):(function(t){return`${Yl(tn(t))}|lt:${t.limitType}`})(r)}function fB(r,e){return r instanceof It&&e instanceof It?DD(r,e):!(r instanceof It&&!(e instanceof It)||!(r instanceof It)&&e instanceof It)&&lS(r,e)}function pB(r){return rr(r)?cr(r):Yl(r)}function eC(r,e){return r instanceof It&&e instanceof It?DD(r,e):!(r instanceof It&&!(e instanceof It)||!(r instanceof It)&&e instanceof It)&&Vm(r,e)}/**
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
 */var Uu=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&iS(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=du(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=du(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=jI();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=RI(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(pe.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ie())}isEqual(e){return this.batchId===e.batchId&&_a(this.mutations,e.mutations,(t,n)=>sw(t,n))&&_a(this.baseMutations,e.baseMutations,(t,n)=>sw(t,n))}},Ng=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){ee(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return fS})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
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
 */var Rh="";function kt(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Tw(e)),e=tR(r.get(t),e);return Tw(e)}function tR(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case Rh:t+="";break;default:t+=i}}return t}function Tw(r){return r+Rh+""}function Gn(r){let e=r.length;if(ee(e>=2,64408,{path:r}),e===2)return ee(r.charAt(0)===Rh&&r.charAt(1)==="",56145,{path:r}),Se.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(Rh,i);switch((a<0||a>t)&&ue(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:ue(61167,{path:r})}i=a+2}return new Se(n)}/**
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
 */var Js="remoteDocuments",uc="owner",ra="owner",Hu="mutationQueues",nR="userId",yn="mutations",bw="batchId",ni="userMutationsIndex",Aw=["userId","batchId"];/**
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
 */function Vl(r,e){return[r,kt(e)]}function bD(r,e,t){return[r,kt(e),t]}var rR={},$a="documentMutations",Ph="remoteDocumentsV14",sR=["prefixPath","collectionGroup","readTime","documentId"],Gl="documentKeyIndex",iR=["prefixPath","collectionGroup","documentId"],AD="collectionGroupIndex",aR=["collectionGroup","readTime","prefixPath","documentId"],ju="remoteDocumentGlobal",kg="remoteDocumentGlobalKey",Ka="targets",vD="queryTargetsIndex",oR=["canonicalId","targetId"],Ja="targetDocuments",uR=["targetId","path"],tC="documentTargetsIndex",cR=["path","targetId"],Nh="targetGlobalKey",ci="targetGlobal",qu="collectionParents",lR=["collectionId","parent"],za="clientMetadata",hR="clientId",gB="bundles",BR="bundleId",mB="namedQueries",dR="name",nC="indexConfiguration",fR="indexId",Og="collectionGroupIndex",pR="collectionGroup",mu="indexState",gR=["indexId","uid"],SD="sequenceNumberIndex",mR=["uid","sequenceNumber"],Cu="indexEntries",CR=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],RD="documentKeyIndex",ER=["indexId","uid","orderedDocumentKey"],CB="documentOverlays",_R=["userId","collectionPath","documentId"],xg="collectionPathOverlayIndex",yR=["userId","collectionPath","largestBatchId"],PD="collectionGroupOverlayIndex",wR=["userId","collectionGroup","largestBatchId"],rC="globals",IR="name",ND=[Hu,yn,$a,Js,Ka,uc,ci,Ja,za,ju,qu,gB,mB],DR=[...ND,CB],kD=[Hu,yn,$a,Ph,Ka,uc,ci,Ja,za,ju,qu,gB,mB,CB],OD=kD,sC=[...OD,nC,mu,Cu],TR=sC,xD=[...sC,rC],bR=xD;/**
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
 */function LD(r,e,t){let n=r.store(yn),s=r.store($a),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(h,d,g)=>(o++,g.delete()));i.push(c.next(()=>{ee(o===1,47070,{batchId:t.batchId})}));let l=[];for(let h of t.mutations){let d=bD(e,h.key.path,t.batchId);i.push(s.delete(d)),l.push(h.key)}return M.waitFor(i).next(()=>l)}function kh(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw ue(14731);e=r.noDocument}return JSON.stringify(e).length}/**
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
 */var $u=class extends dh{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function lt(r,e){let t=he(r);return Jr.Kr(t.Xi,e)}/**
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
 */var Ni=class r{constructor(e,t,n,s,i=pe.min(),a=pe.min(),o=Ge.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var Oh=class{constructor(e){this.es=e}};function AR(r,e){let t;if(e.document)t=IS(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=se.fromSegments(e.noDocument.path),s=Oi(e.noDocument.readTime);t=Tt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return ue(56709);{let n=se.fromSegments(e.unknownDocument.path),s=Oi(e.unknownDocument.version);t=Tt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new He(s[0],s[1]);return pe.fromTimestamp(i)})(e.readTime)),t}function vw(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:xh(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:Ru(i,a.key),fields:a.data.value.mapValue.fields,updateTime:ai(i,a.version.toTimestamp()),createTime:ai(i,a.createTime.toTimestamp())}})(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:ki(e.version)};else{if(!e.isUnknownDocument())return ue(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:ki(e.version)}}return n}function xh(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function ki(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Oi(r){let e=new He(r.seconds,r.nanoseconds);return pe.fromTimestamp(e)}function Qs(r,e){let t=(e.baseMutations||[]).map(i=>Yf(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>Yf(r.es,i)),s=He.fromMillis(e.localWriteTimeMs);return new Uu(e.batchId,s,t,n)}function hu(r,e){let t=Oi(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?Oi(e.lastLimboFreeSnapshotVersion):pe.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;ee((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(vR);return new It(o,l)})(e.query,r.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return ee(o===1,1966,{count:o}),tn(eo(KI(a.documents[0])))})(e.query):(function(a){return tn(QI(a))})(e.query),new Ni(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,Ge.fromBase64String(e.resumeToken))}function FD(r,e){let t=ki(e.snapshotVersion),n=ki(e.lastLimboFreeSnapshotVersion),s;s=rr(e.target)?YI(r.es,e.target):Gm(e.target)?zI(r.es,e.target):WI(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:pB(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function MD(r){let e=QI({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Zl(e,e.limit,"L"):e}function Pl(r,e){return new Ku(e.largestBatchId,Yf(r.es,e.overlayMutation))}function Sw(r,e){let t=e.path.lastSegment();return[r,kt(e.path.popLast()),t]}function Rw(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:ki(n.readTime),documentKey:kt(n.documentKey.path),largestBatchId:n.largestBatchId}}function vR(r){switch(r.name){case"collection":return new Si(r.args[0].referenceValue,{});case"collection_group":return new Ri(r.args[1].stringValue,{});case"database":return new Ga({});case"documents":return new Ua(r.args.map(e=>e.referenceValue),{});case"where":return new Ha(Lg(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new Yr(typeof e=="number"?e:Number(e),{})}case"sort":return new ja(r.args.map(e=>(function(n){let s=n.mapValue?.fields;return new ku(Lg(s.expression),s.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function Lg(r){return r.fieldReferenceValue?new Wr(pr("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new j(t.functionValue.name,t.functionValue.args?.map(Lg)||[])})(r):vi._fromProto(r)}var Lh=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){ee(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Nr(e).oi({index:ni,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=da(e),a=Nr(e);return a.add({}).next(o=>{ee(typeof o=="number",49019);let c=new Uu(o,t,n,s),l=(function(w,p,N){let x=N.baseMutations.map(te=>rh(w.es,te)),z=N.mutations.map(te=>rh(w.es,te));return{userId:p,batchId:N.batchId,localWriteTimeMs:N.localWriteTime.toMillis(),baseMutations:x,mutations:z}})(this.serializer,this.userId,c),h=[],d=new Le((g,w)=>Ee(g.canonicalString(),w.canonicalString()));for(let g of s){let w=bD(this.userId,g.key.path,o);d=d.add(g.key.path.popLast()),h.push(a.put(l)),h.push(i.put(w,rR))}return d.forEach(g=>{h.push(this.indexManager.addToCollectionParentIndex(e,g))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),M.waitFor(h).next(()=>c)})}lookupMutationBatch(e,t){return Nr(e).get(t).next(n=>n?(ee(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),Qs(this.serializer,n)):null)}rs(e,t){return this.ts[t]?M.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return Nr(e).oi({index:ni,range:s},(a,o,c)=>{o.userId===this.userId&&(ee(o.batchId>=n,47524,{ss:n}),i=Qs(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=ri;return Nr(e).oi({index:ni,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,ri],[this.userId,Number.POSITIVE_INFINITY]);return Nr(e).ni(ni,t).next(n=>n.map(s=>Qs(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Vl(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return da(e).oi({range:s},(a,o,c)=>{let[l,h,d]=a,g=Gn(h);if(l===this.userId&&t.path.isEqual(g))return Nr(e).get(d).next(w=>{if(!w)throw ue(61480,{_s:a,batchId:d});ee(w.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:w.userId,batchId:d}),i.push(Qs(this.serializer,w))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Le(Ee),s=[];return t.forEach(i=>{let a=Vl(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=da(e).oi({range:o},(l,h,d)=>{let[g,w,p]=l,N=Gn(w);g===this.userId&&i.path.isEqual(N)?n=n.add(p):d.done()});s.push(c)}),M.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Vl(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Le(Ee);return da(e).oi({range:a},(c,l,h)=>{let[d,g,w]=c,p=Gn(g);d===this.userId&&n.isPrefixOf(p)?p.length===s&&(o=o.add(w)):h.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(Nr(e).get(i).next(a=>{if(a===null)throw ue(35274,{batchId:i});ee(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(Qs(this.serializer,a))}))}),M.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return LD(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),M.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return M.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return da(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=Gn(i[1]);s.push(c)}else o.done()}).next(()=>{ee(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return VD(e,this.userId,t)}Es(e){return GD(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:ri,lastStreamToken:""})}};function VD(r,e,t){let n=Vl(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return da(r).oi({range:i,_i:!0},(o,c,l)=>{let[h,d,g]=o;h===e&&d===s&&(a=!0),l.done()}).next(()=>a)}function Nr(r){return lt(r,yn)}function da(r){return lt(r,$a)}function GD(r){return lt(r,Hu)}/**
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
 */var Fg=class{getBundleMetadata(e,t){return Pw(e).get(t).next(n=>{if(n)return(function(i){return{id:i.bundleId,createTime:Oi(i.createTime),version:i.version}})(n)})}saveBundleMetadata(e,t){return Pw(e).put((function(s){return{bundleId:s.id,createTime:ki(Gt(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return Nw(e).get(t).next(n=>{if(n)return(function(i){return{name:i.name,query:MD(i.bundledQuery),readTime:Oi(i.readTime)}})(n)})}saveNamedQuery(e,t){return Nw(e).put((function(s){return{name:s.name,readTime:ki(Gt(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};function Pw(r){return lt(r,gB)}function Nw(r){return lt(r,mB)}/**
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
 */var Fh=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return sa(e).get(Sw(this.userId,t)).next(n=>n?Pl(this.serializer,n):null)}getOverlays(e,t){let n=un();return M.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=un();return sa(e).oi((s,i)=>{let a=Pl(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new Ku(t,a);s.push(this.hs(e,o))}),M.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(kt(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(sa(e).si(xg,o))}),M.waitFor(i)}getOverlaysForCollection(e,t,n){let s=un(),i=kt(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return sa(e).ni(xg,a).next(o=>{for(let c of o){let l=Pl(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=un(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return sa(e).oi({index:PD,range:o},(c,l,h)=>{let d=Pl(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):h.done()}).next(()=>i)}hs(e,t){return sa(e).put((function(s,i,a){let[o,c,l]=Sw(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:rh(s.es,a.mutation)}})(this.serializer,this.userId,t))}};function sa(r){return lt(r,CB)}/**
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
 */var Mg=class{Ts(e){return lt(e,rC)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?Ge.fromUint8Array(n):Ge.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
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
 */var sr=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(qe(e.integerValue));else if("doubleValue"in e){let n=qe(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(wn(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=ic(e);if(n===de.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===de.ge)this.Ss(e.mapValue,t);else if(n===de.me)this.As(t,999);else if(n===de.fe)this.As(t,7);else if(n===de.de){let s=e.mapValue?.fields,i=s?.[ba],a=i?.bytesValue,o=wn(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(Ge.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===de.Pe)this.vs(e.mapValue,t);else if(n===de.Ve)this.Ds(e.mapValue,t);else if(n===de.Ie)this.Cs(e.mapValue,t);else if(n===de.Re)this.Fs(e.mapValue,t);else if(n===de.Ae){let s=parseFloat(e.mapValue.fields[hr].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):ue(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Ia(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(qe(e.fields[us].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=lr(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=fi,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(qe(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);se.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[ir].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[pi]?.stringValue||"";t.ys(wn(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[ba]?.bytesValue||"";t.ys(wn(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Fn]?.mapValue?.fields||{};s&&(t.Ls(s[Da]?.stringValue||""),t.Ls(s[Ta]?.stringValue||"")),this.gs(t)}};sr.$s=new sr;/**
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
 */var ia=255;function SR(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function kw(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=SR(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}var Vg=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=kw(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=kw(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(ia),this.Xs(255)}e_(){this.t_(ia),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===ia?(this.Xs(ia),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===ia?(this.t_(ia),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},Gg=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},Ug=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},Ys=class{constructor(){this.r_=new Vg,this.ascending=new Gg(this.r_),this.descending=new Ug(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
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
 */var Xs=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:Ul(this.o_),directionalValue:Ul(this.a_),orderedDocumentKey:Ul(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function kr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=Ow(r.o_,e.o_),t!==0?t:(t=Ow(r.a_,e.a_),t!==0?t:se.comparator(r.__,e.__)))}function Ow(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Ul(r){return YB()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function xw(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}var Mh=class{constructor(e){this.E_=new Le((t,n)=>rt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(ee(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=Gf(e);if(t!==void 0&&!this.R_(t))return!1;let n=Ks(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Le(rt.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new ii(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new ii(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new ii(n.field,n.dir==="asc"?0:1)));return new wi(wi.UNKNOWN_ID,this.collectionId,t,Na.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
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
 */function UD(r){if(ee(r instanceof ve||r instanceof Oe,20012),r instanceof ve){if(r instanceof Ql){let t=r.value.arrayValue?.values?.map(n=>ve.create(r.field,"==",n))||[];return Oe.create(t,"or")}return r}let e=r.filters.map(t=>UD(t));return Oe.create(e,r.op)}function RR(r){if(r.getFilters().length===0)return[];let e=qg(UD(r));return ee(HD(e),7391),Hg(e)||jg(e)?[e]:e.getFilters()}function Hg(r){return r instanceof ve}function jg(r){return r instanceof Oe&&Fm(r)}function HD(r){return Hg(r)||jg(r)||(function(t){if(t instanceof Oe&&Nf(t)){for(let n of t.getFilters())if(!Hg(n)&&!jg(n))return!1;return!0}return!1})(r)}function qg(r){if(ee(r instanceof ve||r instanceof Oe,34018),r instanceof ve)return r;if(r.filters.length===1)return qg(r.filters[0]);let e=r.filters.map(n=>qg(n)),t=Oe.create(e,r.op);return t=Vh(t),HD(t)?t:(ee(t instanceof Oe,64498),ee(Ra(t),40251),ee(t.filters.length>1,57927),t.filters.reduce((n,s)=>iC(n,s)))}function iC(r,e){let t;return ee(r instanceof ve||r instanceof Oe,38388),ee(e instanceof ve||e instanceof Oe,25473),t=r instanceof ve?e instanceof ve?(function(s,i){return Oe.create([s,i],"and")})(r,e):Lw(r,e):e instanceof ve?Lw(e,r):(function(s,i){if(ee(s.filters.length>0&&i.filters.length>0,48005),Ra(s)&&Ra(i))return OI(s,i.getFilters());let a=Nf(s)?s:i,o=Nf(s)?i:s,c=a.filters.map(l=>iC(l,o));return Oe.create(c,"or")})(r,e),Vh(t)}function Lw(r,e){if(Ra(e))return OI(e,r.getFilters());{let t=e.filters.map(n=>iC(r,n));return Oe.create(t,"or")}}function Vh(r){if(ee(r instanceof ve||r instanceof Oe,11850),r instanceof ve)return r;let e=r.getFilters();if(e.length===1)return Vh(e[0]);if(NI(r))return r;let t=e.map(s=>Vh(s)),n=[];return t.forEach(s=>{s instanceof ve?n.push(s):s instanceof Oe&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Oe.create(n,r.op)}/**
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
 */var $g=class{constructor(){this.f_=new Ju}addToCollectionParentIndex(e,t){return this.f_.add(t),M.resolve()}getCollectionParents(e,t){return M.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return M.resolve()}deleteFieldIndex(e,t){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,t){return M.resolve()}getDocumentsMatchingTarget(e,t){return M.resolve(null)}getIndexType(e,t){return M.resolve(0)}getFieldIndexes(e,t){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,t){return M.resolve(dn.min())}getMinOffsetFromCollectionGroup(e,t){return M.resolve(dn.min())}updateCollectionGroup(e,t,n){return M.resolve()}updateIndexEntries(e,t){return M.resolve()}},Ju=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Le(Se.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Le(Se.comparator)).toArray()}};/**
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
 */var Fw="IndexedDbIndexManager",Nl=new Uint8Array(0),Kg=class{constructor(e,t){this.databaseId=t,this.m_=new Ju,this.p_=new Dn(n=>Yl(n),(n,s)=>Vm(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:kt(s)};return Mw(e).put(i)}return M.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[nI(t),""],!1,!0);return Mw(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(Gn(a.parent))}return n})}addFieldIndex(e,t){let n=ou(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=oa(e);return i.next(o=>{a.put(Rw(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=ou(e),s=oa(e),i=aa(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=ou(e),n=aa(e),s=oa(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return M.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Mh(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=aa(e),s=!0,i=new Map;return M.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=Ie(),o=[];return M.forEach(i,(c,l)=>{Q(Fw,`Using index ${(function(Y){return`id=${Y.indexId}|cg=${Y.collectionGroup}|f=${Y.fields.map(oe=>`${oe.fieldPath}:${oe.kind}`).join(",")}`})(c)} to execute ${Yl(t)}`);let h=(function(Y,oe){let we=Gf(oe);if(we===void 0)return null;for(let fe of Xl(Y,we.fieldPath))switch(fe.op){case"array-contains-any":return fe.value.arrayValue.values||[];case"array-contains":return[fe.value]}return null})(l,c),d=(function(Y,oe){let we=new Map;for(let fe of Ks(oe))for(let R of Xl(Y,fe.fieldPath))switch(R.op){case"==":case"in":we.set(fe.fieldPath.canonicalString(),R.value);break;case"not-in":case"!=":return we.set(fe.fieldPath.canonicalString(),R.value),Array.from(we.values())}return null})(l,c),g=(function(Y,oe){let we=[],fe=!0;for(let R of Ks(oe)){let A=R.kind===0?cw(Y,R.fieldPath,Y.startAt):lw(Y,R.fieldPath,Y.startAt);we.push(A.value),fe&&(fe=A.inclusive)}return new fr(we,fe)})(l,c),w=(function(Y,oe){let we=[],fe=!0;for(let R of Ks(oe)){let A=R.kind===0?lw(Y,R.fieldPath,Y.endAt):cw(Y,R.fieldPath,Y.endAt);we.push(A.value),fe&&(fe=A.inclusive)}return new fr(we,fe)})(l,c),p=this.w_(c,l,g),N=this.w_(c,l,w),x=this.b_(c,l,d),z=this.S_(c.indexId,h,p,g.inclusive,N,w.inclusive,x);return M.forEach(z,te=>n.ii(te,t.limit).next(Y=>{Y.forEach(oe=>{let we=se.fromSegments(oe.documentKey);a.has(we)||(a=a.add(we),o.push(we))})}))}).next(()=>o)}return M.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=RR(Oe.create(e.filters,"and")).map(n=>Hf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),h=[];for(let d=0;d<c;++d){let g=t?this.x_(t[d/l]):Nl,w=this.v_(e,g,n[d%l],s),p=this.D_(e,g,i[d%l],a),N=o.map(x=>this.v_(e,g,x,!0));h.push(...this.createRange(w,p,N))}return h}v_(e,t,n,s){let i=new Xs(e,se.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new Xs(e,se.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Mh(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return M.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<(function(c){let l=new Le(rt.comparator),h=!1;for(let d of c.filters)for(let g of d.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?h=!0:l=l.add(g.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(h?1:0)})(i)&&(n=1):n=0})).next(()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new Ys;for(let s of Ks(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);sr.$s.Ps(i,a)}return n.n_()}x_(e){let t=new Ys;return sr.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new Ys;return sr.$s.Ps(gi(this.databaseId,t),n.i_((function(i){let a=Ks(i);return a.length===0?0:a[a.length-1].kind})(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new Ys);let i=0;for(let a of Ks(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&Hr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);sr.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new Ys;c.seed(o.n_()),sr.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof ve&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=ou(e),s=oa(e);return(t?n.ni(Og,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return M.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push((function(h,d){let g=d?new Na(d.sequenceNumber,new dn(Oi(d.readTime),new se(Gn(d.documentKey)),d.largestBatchId)):Na.empty(),w=h.fields.map(([p,N])=>new ii(rt.fromServerFormat(p),N));return new wi(h.indexId,h.collectionGroup,w,g)})(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:Ee(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=ou(e),i=oa(e);return this.B_(e).next(a=>s.ni(Og,IDBKeyRange.bound(t,t)).next(o=>M.forEach(o,c=>i.put(Rw(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return M.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?M.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),M.forEach(o,c=>this.L_(e,s,c).next(l=>{let h=this.U_(i,c);return l.isEqual(h)?M.resolve():this.k_(e,i,c,l,h)}))))})}Q_(e,t,n,s){return aa(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return aa(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=aa(e),i=new Le(kr);return s.oi({index:RD,range:IDBKeyRange.only([n.indexId,this.uid,Ul(this.F_(n,t))])},(a,o)=>{i=i.add(new Xs(n.indexId,t,xw(o.arrayValue),xw(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Le(kr),s=this.C_(t,e);if(s==null)return n;let i=Gf(t);if(i!=null){let a=e.data.field(i.fieldPath);if(Hr(a))for(let o of a.arrayValue.values||[])n=n.add(new Xs(t.indexId,e.key,this.x_(o),s))}else n=n.add(new Xs(t.indexId,e.key,Nl,s));return n}k_(e,t,n,s,i){Q(Fw,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,h,d,g){let w=c.getIterator(),p=l.getIterator(),N=na(w),x=na(p);for(;N||x;){let z=!1,te=!1;if(N&&x){let Y=h(N,x);Y<0?te=!0:Y>0&&(z=!0)}else N!=null?te=!0:z=!0;z?(d(x),x=na(p)):te?(g(N),N=na(w)):(N=na(w),x=na(p))}})(s,i,kr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),M.waitFor(a)}B_(e){let t=1;return oa(e).oi({index:SD,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>kr(a,o)).filter((a,o,c)=>!o||kr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=kr(a,e),c=kr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,Nl,se.empty()),c=s[a+1].l_(this.uid,Nl,se.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return kr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Vw)}getMinOffset(e,t){return M.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||ue(44426))).next(Vw)}};function Mw(r){return lt(r,qu)}function aa(r){return lt(r,Cu)}function ou(r){return lt(r,nC)}function oa(r){return lt(r,mu)}function Vw(r){ee(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;Mm(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new dn(e.readTime,e.documentKey,t)}/**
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
 */var ts=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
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
 */var Jg=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new ts(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>pe.fromTimestamp(new He(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>ua(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(ee(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return ua(e).oi((a,o)=>{let c=hu(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>M.waitFor(i)).next(()=>s)}forEachTarget(e,t){return ua(e).oi((n,s)=>{let i=hu(this.serializer,s);t(i)})}z_(e){return Gw(e).get(Nh).next(t=>(ee(t!==null,2888),t))}H_(e,t){return Gw(e).put(Nh,t)}J_(e,t){return ua(e).put(FD(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=pB(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return ua(e).oi({range:s,index:vD},(a,o,c)=>{let l=hu(this.serializer,o);eC(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=Lr(e);return t.forEach(a=>{let o=kt(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),M.waitFor(s)}removeMatchingKeys(e,t,n){let s=Lr(e);return M.forEach(t,i=>{let a=kt(i.path);return M.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=Lr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=Lr(e),i=Ie();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=Gn(a[1]),h=new se(l);i=i.add(h)}).next(()=>i)}containsKey(e,t){let n=kt(t.path),s=IDBKeyRange.bound([n],[nI(n)],!1,!0),i=0;return Lr(e).oi({index:tC,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return ua(e).get(t).next(n=>n?hu(this.serializer,n):null)}};function ua(r){return lt(r,Ka)}function Gw(r){return lt(r,ci)}function Lr(r){return lt(r,Ja)}/**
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
 */var zg=class{constructor(e,t){this.db=e,this.garbageCollector=uD(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return kl(e,n)}removeReference(e,t,n){return kl(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return kl(e,t)}eo(e,t){return(function(s,i){let a=!1;return GD(s).ai(o=>VD(s,o,i).next(c=>(c&&(a=!0),M.resolve(!c)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,pe.min()),Lr(e).delete((function(d){return[0,kt(d.path)]})(a))))});s.push(c)}}).next(()=>M.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return kl(e,t)}X_(e,t){let n=Lr(e),s,i=Nt.Lr;return n.oi({index:tC},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==Nt.Lr&&t(new se(Gn(s)),i),i=l,s=c):i=Nt.Lr}).next(()=>{i!==Nt.Lr&&t(new se(Gn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function kl(r,e){return Lr(r).put((function(n,s){return{targetId:0,path:kt(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function jD(r,e){let t=e;for(let n of r.stages)t=PR({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function EB(r,e){return jD(r,[e]).length>0}function qD(r,e){return Qe(r)?EB(r,e):hB(r,e)}function PR(r,e,t){if(e instanceof Si)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Ha)return(function(s,i,a){return a.filter(o=>{let c=gu(me(i.condition).evaluate(s,o));return c!==void 0&&hn(c,Jt)})})(r,e,t);if(e instanceof Ri)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Ga)return(function(s,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Ua)return(function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof Yr)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof ja)return(function(s,i,a){let o=i.orderings.map(c=>({no:me(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of o){let g=gu(h.evaluate(s,c)),w=gu(h.evaluate(s,l)),p=Ot(g??Br,w??Br);if(p!==0)return d==="ascending"?p:-p}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Wg(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof ja)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=gu(me(s.expr).evaluate({serializer:r.serializer},t)),a=gu(me(s.expr).evaluate({serializer:r.serializer},n)),o=Ot(i||Br,a||Br);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function Ef(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Yr)return{limit:t.limit}}}/**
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
 */var Gh=class{constructor(){this.changes=new Dn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Tt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?M.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var Qg=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Or(e).put(n)}removeEntry(e,t,n){return Or(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],xh(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=Tt.newInvalidDocument(t);return Or(e).oi({index:Gl,range:IDBKeyRange.only(uu(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:Tt.newInvalidDocument(t)};return Or(e).oi({index:Gl,range:IDBKeyRange.only(uu(t))},(s,i)=>{n={document:this.io(t,i),size:kh(i)}}).next(()=>n)}getEntries(e,t){let n=ut();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=ut();return Or(e).oi((n,s)=>{let i=this.io(se.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=ut(),s=new $e(se.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,kh(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return M.resolve();let s=new Le(jw);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(uu(s.first()),uu(s.last())),a=s.getIterator(),o=a.getNext();return Or(e).oi({index:Gl,range:i},(c,l,h)=>{let d=se.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&jw(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?h.ti(uu(o)):h.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=Qe(t)?Se.fromString(oc(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),xh(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Or(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let h=ut();for(let d of l){let g=this.io(se.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);g.isFoundDocument()&&(qD(t,g)||s.has(g.key))&&(h=h.insert(g.key,g))}return h})}getAllFromCollectionGroup(e,t,n,s){let i=ut(),a=Hw(t,n),o=Hw(t,dn.max());return Or(e).oi({index:AD,range:IDBKeyRange.bound(a,o,!0)},(c,l,h)=>{let d=this.io(se.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new Yg(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Uw(e).get(kg).next(t=>(ee(!!t,20021),t))}ro(e,t){return Uw(e).put(kg,t)}io(e,t){if(t){let n=AR(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(pe.min())))return n}return Tt.newInvalidDocument(e)}};function $D(r){return new Qg(r)}var Yg=class extends Gh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new Dn(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Le((i,a)=>Ee(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=vw(this.uo.serializer,a);s=s.add(i.path.popLast());let l=kh(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=vw(this.uo.serializer,a.convertToNoDocument(pe.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),M.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function Uw(r){return lt(r,ju)}function Or(r){return lt(r,Ph)}function uu(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Hw(r,e){let t=e.documentKey.path.toArray();return[r,xh(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function jw(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=Ee(t[i],n[i]),s)return s;return s=Ee(t.length,n.length),s||(s=Ee(t[t.length-2],n[n.length-2]),s||Ee(t[t.length-1],n[n.length-1]))}/**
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
 */var Xg=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Uh=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&du(n.mutation,s,Zt.empty(),He.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ie()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ie()){let s=un();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=zs();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=un();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ie()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=ut(),a=pu(),o=(function(){return pu()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof In)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),du(h.mutation,l,h.mutation.getFieldMask(),He.now())):a.set(l.key,Zt.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>o.set(l,new Xg(h,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=pu(),s=new $e((a,o)=>a-o),i=Ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||Zt.empty();h=o.applyToLocalView(l,h),n.set(c,h);let d=(s.get(o.batchId)||Ie()).add(c);s=s.insert(o.batchId,d)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,h=c.value,d=jI();h.forEach(g=>{if(!i.has(g)){let w=RI(t.get(g),n.get(g));w!==null&&d.set(g,w),i=i.add(g)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return M.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return Qe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):uS(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Um(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):M.resolve(un()),o=Pa,c=i;return a.next(l=>M.forEach(l,(h,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(h)?M.resolve():this.remoteDocumentCache.getEntry(e,h).next(g=>{c=c.insert(h,g)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,Ie())).next(h=>({batchId:o,changes:HI(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next(n=>{let s=zs();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=zs();return this.indexManager.getCollectionParents(e,i).next(o=>M.forEach(o,c=>{let l=(function(d,g){return new Ii(g,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,g)=>{a=a.insert(d,g)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>hB(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(ur(t)==="collection_group"){let i=Ym(t),a=zs();return this.indexManager.getCollectionParents(e,i).next(o=>M.forEach(o,c=>{let l=(function(d,g){let w=d.stages.map(p=>p instanceof Ri?new Si(g.canonicalString(),{}):p);return new It(d.serializer,w)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,g)=>{a=a.insert(d,g)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,ur(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=Ie();for(let c of bh(t))o=o.add(se.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new Z("invalid-argument",`Invalid pipeline source to execute offline: ${cr(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>EB(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,Tt.newInvalidDocument(o)))});let s=zs();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&du(o.mutation,a,Zt.empty(),He.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(ur(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Se.fromString(oc(t)),n);case"collection_group":throw new Z("invalid-argument",`Unexpected collection group pipeline: ${cr(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,bh(t).map(s=>se.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new Z("invalid-argument",`Failed to get overlays for pipeline: ${cr(t)}`)}}};/**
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
 */var Zg=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return M.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Gt(s.createTime)}})(t)),M.resolve()}getNamedQuery(e,t){return M.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:MD(s.bundledQuery),readTime:Gt(s.readTime)}})(t)),M.resolve()}};/**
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
 */var em=class{constructor(){this.overlays=new $e(se.comparator),this.ho=new Map}getOverlay(e,t){return M.resolve(this.overlays.get(t))}getOverlays(e,t){let n=un();return M.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=un();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),M.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),M.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),M.resolve()}getOverlaysForCollection(e,t,n){let s=un(),i=t.length+1,a=new se(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return M.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new $e((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=un(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let o=un(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>o.set(l,h)),!(o.size()>=s)););return M.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Ku(t,n));let i=this.ho.get(t);i===void 0&&(i=Ie(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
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
 */var tm=class{constructor(){this.sessionToken=Ge.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,M.resolve()}};/**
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
 */var zu=class{constructor(){this.To=new Le(nt.Po),this.Io=new Le(nt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new nt(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new nt(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new se(new Se([])),n=new nt(t,e),s=new nt(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new se(new Se([])),n=new nt(t,e),s=new nt(t,e+1),i=Ie();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new nt(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},nt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return se.comparator(e.key,t.key)||Ee(e.wo,t.wo)}static Ro(e,t){return Ee(e.wo,t.wo)||se.comparator(e.key,t.key)}};/**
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
 */var nm=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Le(nt.Po)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Uu(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new nt(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return M.resolve(a)}lookupMutationBatch(e,t){return M.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?ri:this.ss-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new nt(t,0),s=new nt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Le(Ee);return t.forEach(s=>{let i=new nt(s,0),a=new nt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),M.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;se.isDocumentKey(i)||(i=i.child(""));let a=new nt(new se(i),0),o=new Le(Ee);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),M.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ee(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return M.forEach(t.mutations,s=>{let i=new nt(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new nt(t,0),s=this.bo.firstAfterOrEqual(n);return M.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var rm=class{constructor(e){this.Co=e,this.docs=(function(){return new $e(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return M.resolve(n?n.document.mutableCopy():Tt.newInvalidDocument(t))}getEntries(e,t){let n=ut();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Tt.newInvalidDocument(s))}),M.resolve(n)}getAllEntries(e){let t=ut();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),M.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;Qe(t)?(i=Se.fromString(oc(t)),a=h=>EB(t,h)):(i=t.path,a=h=>hB(t,h));let o=ut(),c=new se(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||Mm(MI(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return M.resolve(o)}getAllFromCollectionGroup(e,t,n,s){ue(9500)}Fo(e,t){return M.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new sm(this)}getSize(e){return M.resolve(this.size)}},sm=class extends Gh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),M.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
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
 */var im=class{constructor(e){this.persistence=e,this.Oo=new Dn(t=>pB(t),eC),this.lastRemoteSnapshotVersion=pe.min(),this.highestTargetId=0,this.Mo=0,this.No=new zu,this.targetCount=0,this.Bo=ts.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),M.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new ts(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,M.resolve()}updateTargetData(e,t){return this.J_(t),M.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),M.waitFor(i).next(()=>s)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return M.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),M.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),M.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return M.resolve(n)}containsKey(e,t){return M.resolve(this.No.containsKey(t))}};/**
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
 */var Wu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Nt(0),this.Uo=!1,this.Uo=!0,this.ko=new tm,this.referenceDelegate=e(this),this.Qo=new im(this),this.indexManager=new $g,this.remoteDocumentCache=(function(s){return new rm(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new Oh(t),this.Ko=new Zg(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new em,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new nm(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){Q("MemoryPersistence","Starting transaction:",e);let s=new am(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return M.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},am=class extends dh{constructor(e){super(),this.currentSequenceNumber=e}},Hh=class r{constructor(e){this.persistence=e,this.zo=new zu,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw ue(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),M.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),M.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),M.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.Yo,n=>{let s=se.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,pe.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return M.or([()=>M.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},jh=class r{constructor(e,t){this.persistence=e,this.Xo=new Dn(n=>kt(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=uD(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return M.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return M.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?M.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,pe.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),M.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),M.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),M.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Jl(e.data.value)),t}eo(e,t,n){return M.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return M.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var om=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new fh("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(uc)})(e),(function(c){c.createObjectStore(Hu,{keyPath:nR}),c.createObjectStore(yn,{keyPath:bw,autoIncrement:!0}).createIndex(ni,Aw,{unique:!0}),c.createObjectStore($a)})(e),qw(e),(function(c){c.createObjectStore(Js)})(e));let a=M.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(Ja),c.deleteObjectStore(Ka),c.deleteObjectStore(ci)})(e),qw(e)),a=a.next(()=>(function(c){let l=c.store(ci),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:pe.min().toTimestamp(),targetCount:0};return l.put(Nh,h)})(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>(function(c,l){return l.store(yn).ni().next(d=>{c.deleteObjectStore(yn),c.createObjectStore(yn,{keyPath:bw,autoIncrement:!0}).createIndex(ni,Aw,{unique:!0});let g=l.store(yn),w=d.map(p=>g.put(p));return M.waitFor(w)})})(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(za,{keyPath:hR})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>((function(c){c.createObjectStore(ju)})(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(gB,{keyPath:BR})})(e),(function(c){c.createObjectStore(mB,{keyPath:dR})})(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(CB,{keyPath:_R});l.createIndex(xg,yR,{unique:!1}),l.createIndex(PD,wR,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>(function(c){let l=c.createObjectStore(Ph,{keyPath:sR});l.createIndex(Gl,iR),l.createIndex(AD,aR)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(Js))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>(function(c){c.createObjectStore(nC,{keyPath:fR,autoIncrement:!0}).createIndex(Og,pR,{unique:!1}),c.createObjectStore(mu,{keyPath:gR}).createIndex(SD,mR,{unique:!1}),c.createObjectStore(Cu,{keyPath:CR}).createIndex(RD,ER,{unique:!1})})(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(mu).clear()}).next(()=>{t.objectStore(Cu).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(rC,{keyPath:IR})})(e)})),n<18&&s>=18&&YB()&&(a=a.next(()=>{t.objectStore(mu).clear()}).next(()=>{t.objectStore(Cu).clear()})),a}ta(e){let t=0;return e.store(Js).oi((n,s)=>{t+=kh(s)}).next(()=>{let n={byteSize:t};return e.store(ju).put(kg,n)})}ea(e){let t=e.store(Hu),n=e.store(yn);return t.ni().next(s=>M.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,ri],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(ni,a).next(o=>M.forEach(o,c=>{ee(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=Qs(this.serializer,c);return LD(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store(Ja),n=e.store(Js);return e.store(ci).get(Nh).next(s=>{let i=[];return n.oi((a,o)=>{let c=new Se(a),l=(function(d){return[0,kt(d)]})(c);i.push(t.get(l).next(h=>h?M.resolve():(d=>t.put({targetId:0,path:kt(d),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>M.waitFor(i))})}ra(e,t){e.createObjectStore(qu,{keyPath:lR});let n=t.store(qu),s=new Ju,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:kt(c)})}};return t.store(Js).oi({_i:!0},(a,o)=>{let c=new Se(a);return i(c.popLast())}).next(()=>t.store($a).oi({_i:!0},([a,o,c],l)=>{let h=Gn(o);return i(h.popLast())}))}ia(e){let t=e.store(Ka);return t.oi((n,s)=>{let i=hu(this.serializer,s),a=FD(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(Js),s=[];return n.oi((i,a)=>{let o=t.store(Ph),c=(function(d){return d.document?new se(Se.fromString(d.document.name).popFirst(5)):d.noDocument?se.fromSegments(d.noDocument.path):d.unknownDocument?se.fromSegments(d.unknownDocument.path):ue(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>M.waitFor(s))}_a(e,t){let n=t.store(yn),s=$D(this.serializer),i=new Wu(Hh.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??Ie();Qs(this.serializer,c).keys().forEach(h=>l=l.add(h)),o.set(c.userId,l)}),M.forEach(o,(c,l)=>{let h=new Ct(l),d=Fh.ns(this.serializer,h),g=i.getIndexManager(h),w=Lh.ns(h,this.serializer,g,i.referenceDelegate);return new Uh(s,w,d,g).recalculateAndSaveOverlaysForDocumentKeys(new $u(t,Nt.Lr),c).next()})})}};function qw(r){r.createObjectStore(Ja,{keyPath:uR}).createIndex(tC,cR,{unique:!0}),r.createObjectStore(Ka,{keyPath:"targetId"}).createIndex(vD,oR,{unique:!0}),r.createObjectStore(ci)}var xr="IndexedDbPersistence",_f=18e5,yf=5e3,wf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",KD="main",um=class r{constructor(e,t,n,s,i,a,o,c,l,h,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=h,this.ua=d,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=g=>Promise.resolve(),!r.En())throw new Z(H.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new zg(this,s),this.Pa=t+KD,this.serializer=new Oh(c),this.Ia=new Jr(this.Pa,this.ua,new om(this.serializer)),this.ko=new Mg,this.Qo=new Jg(this.referenceDelegate,this.serializer),this.remoteDocumentCache=$D(this.serializer),this.Ko=new Fg,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,h===!1&&Ze(xr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Z(H.FAILED_PRECONDITION,wf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new Nt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ol(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(ls(e))return Q(xr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return Q(xr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return cu(e).get(ra).next(t=>M.resolve(this.ba(t)))}Sa(e){return Ol(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,_f)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=lt(t,za);return n.ni().next(s=>{let i=this.Da(s,_f),a=s.filter(o=>i.indexOf(o)===-1);return M.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?M.resolve(!0):cu(e).get(ra).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,yf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new Z(H.FAILED_PRECONDITION,wf);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ol(e).ni().next(n=>this.Da(n,yf).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&Q(xr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[uc,za],e=>{let t=new $u(e,Nt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>Ol(e).ni().next(t=>this.Da(t,_f).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return Lh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Kg(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Fh.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){Q(xr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?bR:c===17?xD:c===16?TR:c===15?sC:c===14?OD:c===13?kD:c===12?DR:c===11?ND:void ue(60245)})(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new $u(o,this.$o?this.$o.next():Nt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw Ze(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new Z(H.FAILED_PRECONDITION,iD);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return cu(e).get(ra).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,yf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new Z(H.FAILED_PRECONDITION,wf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return cu(e).put(ra,t)}static En(){return Jr.En()}ya(e){let t=cu(e);return t.get(ra).next(n=>this.ba(n)?(Q(xr,"Releasing primary lease."),t.delete(ra)):M.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Ze(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;QB()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return Q(xr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Ze(xr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Ze("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function cu(r){return lt(r,uc)}function Ol(r){return lt(r,za)}function aC(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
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
 */var cm=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=Ie(),s=Ie();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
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
 */var lm=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var qh=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return QB()?8:aD(Ye())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new lm;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return Qe(t)?M.resolve():n.documentReadCount<this.Wa?(ca()<=Ae.DEBUG&&Q("QueryEngine","SDK will not create cache indexes for query:",fu(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),M.resolve()):(ca()<=Ae.DEBUG&&Q("QueryEngine","Query:",fu(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(ca()<=Ae.DEBUG&&Q("QueryEngine","The SDK decides to create cache indexes for query:",fu(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,tn(t))):M.resolve())}za(e,t){if(Qe(t))return M.resolve(null);let n=t;if(hw(n))return M.resolve(null);let s=tn(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Zl(n,null,"F"),s=tn(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=Ie(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,o,l.readTime)?this.za(e,Zl(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(Qe(t)?(function(a){for(let o of a.stages){if(o instanceof Yr||o instanceof Th)return!1;if(o instanceof Ha){if(o.condition instanceof _h&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Wr&&o.condition._expr.params[0].fieldName===ya)continue;return!1}}return!0})(t):hw(t))||s.isEqual(pe.min())?M.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?M.resolve(null):(ca()<=Ae.DEBUG&&Q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Dw(t)),this.eu(e,a,t,FI(s,Pa)).next(o=>o))})}Za(e,t){let n,s;return Qe(e)?(n=new Le(NR),s=i=>EB(e,i)):(n=new Le(Hm(e)),s=i=>hB(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(Qe(e))return(function(o){return o.stages.some(c=>c instanceof Yr||c instanceof Th)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return ca()<=Ae.DEBUG&&Q("QueryEngine","Using full collection scan to execute query:",Dw(t)),this.ja.getDocumentsMatchingQuery(e,t,dn.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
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
 */var oC="LocalStore",kR=3e8,hm=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new $e(Ee),this.ru=new Dn(i=>pB(i),eC),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Uh(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function JD(r,e,t,n){return new hm(r,e,t,n)}async function zD(r,e){let t=he(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=Ie();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){o.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function OR(r,e){let t=he(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,h){let d=l.batch,g=d.keys(),w=M.resolve();return g.forEach(p=>{w=w.next(()=>h.getEntry(c,p)).next(N=>{let x=l.docVersions.get(p);ee(x!==null,48541),N.version.compareTo(x)<0&&(d.applyToRemoteDocument(N,l),N.isValidDocument()&&(N.setReadTime(l.commitVersion),h.addEntry(N)))})}),w.next(()=>o.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=Ie();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function WD(r){let e=he(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function xR(r,e){let t=he(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((h,d)=>{let g=s.get(d);if(!g)return;o.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let w=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?w=w.withResumeToken(Ge.EMPTY_BYTE_STRING,pe.min()).withLastLimboFreeSnapshotVersion(pe.min()):h.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(h.resumeToken,n)),s=s.insert(d,w),(function(N,x,z){return N.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=kR?!0:z.addedDocuments.size+z.modifiedDocuments.size+z.removedDocuments.size>0})(g,w,h)&&o.push(t.Qo.updateTargetData(i,w))});let c=ut(),l=Ie();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),o.push(LR(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(pe.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(h)}return M.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function LR(r,e,t){let n=Ie(),s=Ie();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=ut();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(pe.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):Q(oC,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function FR(r,e){let t=he(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=ri),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function $h(r,e){let t=he(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,M.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new Ni(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Wa(r,e,t){let n=he(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!ls(a))throw a;Q(oC,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function Bm(r,e,t){let n=he(r),s=pe.min(),i=Ie();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=he(c),g=d.ru.get(h);return g!==void 0?M.resolve(d.nu.get(g)):d.Qo.getTargetData(l,h)})(n,a,Qe(e)?e:tn(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:pe.min(),t?i:Ie())).next(o=>(YD(n,o),{documents:o,cu:i})))}function QD(r,e){let t=he(r),n=he(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function dm(r,e){let t=he(r),n=t.iu.get(e)||pe.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,FI(n,Pa),Number.MAX_SAFE_INTEGER)).then(s=>(YD(t,s),s))}function YD(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||pe.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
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
 */var fm=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Ze(t),this.Au=!1):Q("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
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
 */var $n="RemoteStore",pm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new ts(1e3),this.xu=new ts(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{Fi(this)&&(Q($n,"Restarting streams for network reachability change."),await(async function(c){let l=he(c);l.vu.add(4),await cc(l),l.Fu.set("Unknown"),l.vu.delete(4),await _B(l)})(this))})}),this.Fu=new fm(n,s)}};async function _B(r){if(Fi(r))for(let e of r.Du)await e(!0)}async function cc(r){for(let e of r.Du)await e(!1)}function gm(r,e){return r.wu.get(e)||void 0}function yB(r,e){let t=he(r),n=gm(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(o,c){let l=gm(o,c);l!==void 0&&o.bu.delete(l);let h=(function(g,w){return w%2!=0?g.xu.next():g.Su.next()})(o,c);return o.wu.set(c,h),o.bu.set(h,c),h})(t,e.targetId);Q($n,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Ni(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),lC(t)?cC(t):no(t).cr()&&uC(t,i)}function Qa(r,e){let t=he(r),n=no(t),s=gm(t,e);Q($n,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&XD(t,s),t.yu.size===0&&(n.cr()?n.hr():Fi(t)&&t.Fu.set("Unknown"))}function uC(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(pe.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void Q($n,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}no(r).wr(e)}function XD(r,e){r.Ou.st(e),no(r).br(e)}function cC(r){r.Ou=new $f({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):Ie()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),no(r).start(),r.Fu.Vu()}function lC(r){return Fi(r)&&!no(r).ur()&&r.yu.size>0}function Fi(r){return he(r).vu.size===0}function ZD(r){r.Ou=void 0}async function MR(r){r.Fu.set("Online")}async function VR(r){r.yu.forEach((e,t)=>{uC(r,e)})}async function GR(r,e){ZD(r),lC(r)?(r.Fu.mu(e),cC(r)):r.Fu.set("Unknown")}async function UR(r,e,t){if(r.Fu.set("Online"),e instanceof th&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}})(r,e)}catch(n){Q($n,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Kh(r,n)}else if(e instanceof Ca?r.Ou.It(e):e instanceof eh?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(pe.min()))try{let n=await WD(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Ge.EMPTY_BYTE_STRING,d.snapshotVersion)),XD(i,l);let g=new Ni(d.target,l,h,d.sequenceNumber);uC(i,g)});let c=(function(h,d){let g=new Map;d.targetChanges.forEach((p,N)=>{let x=h.bu.get(N);x!==void 0&&g.set(x,p)});let w=new $e(Ee);return d.targetMismatches.forEach((p,N)=>{let x=h.bu.get(p);x!==void 0&&(w=w.insert(x,N))}),new ka(d.snapshotVersion,g,w,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){Q($n,"Failed to raise snapshot:",n),await Kh(r,n)}}async function Kh(r,e,t){if(!ls(e))throw e;r.vu.add(1),await cc(r),r.Fu.set("Offline"),t||(t=()=>WD(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{Q($n,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await _B(r)})}function eT(r,e){return e().catch(t=>Kh(r,t,e))}async function to(r){let e=he(r),t=ns(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:ri;for(;HR(e);)try{let s=await FR(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,jR(e,s)}catch(s){await Kh(e,s)}tT(e)&&nT(e)}function HR(r){return Fi(r)&&r.gu.length<10}function jR(r,e){r.gu.push(e);let t=ns(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function tT(r){return Fi(r)&&!ns(r).ur()&&r.gu.length>0}function nT(r){ns(r).start()}async function qR(r){ns(r).Fr()}async function $R(r){let e=ns(r);for(let t of r.gu)e.vr(t.mutations)}async function KR(r,e,t){let n=r.gu.shift(),s=Ng.from(n,e,t);await eT(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await to(r)}async function JR(r,e){e&&ns(r).Sr&&await(async function(n,s){if((function(a){return BS(a)&&a!==H.ABORTED})(s.code)){let i=n.gu.shift();ns(n).Er(),await eT(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await to(n)}})(r,e),tT(r)&&nT(r)}async function $w(r,e){let t=he(r);t.asyncQueue.verifyOperationInProgress(),Q($n,"RemoteStore received new credentials");let n=Fi(t);t.vu.add(3),await cc(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await _B(t)}async function mm(r,e){let t=he(r);e?(t.vu.delete(2),await _B(t)):e||(t.vu.add(2),await cc(t),t.Fu.set("Unknown"))}function no(r){return r.Mu||(r.Mu=(function(t,n,s){let i=he(t);return i.Mr(),new ip(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:MR.bind(null,r),wn:VR.bind(null,r),Sn:GR.bind(null,r),yr:UR.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),lC(r)?cC(r):r.Fu.set("Unknown")):(await r.Mu.stop(),ZD(r))})),r.Mu}function ns(r){return r.Nu||(r.Nu=(function(t,n,s){let i=he(t);return i.Mr(),new ap(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:qR.bind(null,r),Sn:JR.bind(null,r),Dr:$R.bind(null,r),Cr:KR.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await to(r)):(await r.Nu.stop(),r.gu.length>0&&(Q($n,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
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
 */var Jh=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Ze("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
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
 */var Cm=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new cn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Z(H.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function hC(r,e){if(Ze("AsyncQueue",`${e}: ${r}`),ls(r))return new Z(H.UNAVAILABLE,`${e}: ${r}`);throw r}/**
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
 */var Eu="IndexBackfiller",Em=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){Q(Eu,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();Q(Eu,`Documents written: ${t}`)}catch(t){ls(t)?Q(Eu,"Ignoring IndexedDB error during index backfill: ",t):await cs(t)}await this.Ju(6e4)})}},_m=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return M.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return Q(Eu,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(Q(Eu,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=MI(i);Mm(a,n)>0&&(n=a)}),new dn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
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
 */var rT="firestore_clients";function Kw(r,e){return`${rT}_${r}_${e}`}var sT="firestore_mutations";function Jw(r,e,t){let n=`${sT}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var iT="firestore_targets";function If(r,e){return`${iT}_${r}_${e}`}/**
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
 */var Ln="SharedClientState",zh=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new Z(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Ze(Ln,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},_u=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new Z(n.error.code,n.error.message))),i?new r(e,n.state,s):(Ze(Ln,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Wh=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=jm();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=BI(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Ze(Ln,`Failed to parse client data for instance '${e}': ${t}`),null)}},ym=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Ze(Ln,`Failed to parse online state: ${e}`),null)}},Qu=class{constructor(){this.activeTargetIds=jm()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},yu=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new $e(Ee),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=Kw(this.persistenceKey,this._c),this.Ec=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.uc=this.uc.insert(this._c,new Qu),this.hc=new RegExp(`^${rT}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${sT}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${iT}_${a}_(\\d+)$`),this.Ic=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Rc=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(Kw(this.persistenceKey,n));if(s){let i=Wh.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(If(this.persistenceKey,e));if(s){let i=_u.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(If(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return Q(Ln,"READ",e,t),t}setItem(e,t){Q(Ln,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){Q(Ln,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(Q(Ln,"EVENT",t.key,t.newValue),t.key===this.lc)return void Ze("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=(function(i){let a=Nt.Lr;if(i!=null)try{let o=JSON.parse(i);ee(typeof o=="number",30636,{Nc:i}),a=o}catch(o){Ze(Ln,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==Nt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new zh(this.currentUser,e,t,n),i=Jw(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=Jw(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=If(this.persistenceKey,e),i=new _u(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return Wh.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return zh.tc(new Ct(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return _u.tc(s,t)}Vc(e){return ym.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);Q(Ln,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=jm();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Qh=class{constructor(){this.Qc=new Qu,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Qu,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */function aT(){return typeof window<"u"?window:null}function Hl(){return typeof document<"u"?document:null}/**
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
 */var Yu=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||se.comparator(t.key,n.key):(t,n)=>se.comparator(t.key,n.key),this.keyedMap=zs(),this.sortedSet=new $e(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Yh=class{constructor(){this.Kc=new $e(se.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):ue(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Ya=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,Yu.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&fB(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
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
 */var wm=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Im=class{constructor(){this.queries=zw(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=he(t),i=s.queries;s.queries=zw(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new Z(H.ABORTED,"Firestore shutting down"))}};function zw(){return new Dn(r=>TD(r),fB)}async function oT(r,e){let t=he(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new wm,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=hC(a,`Initialization of query '${Qe(e.query)?cr(e.query):fu(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&BC(t)}async function uT(r,e){let t=he(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function zR(r,e){let t=he(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&BC(t)}function WR(r,e,t){let n=he(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function BC(r){r.Yc.forEach(e=>{e.next()})}var Dm;(function(r){r.Default="default",r.Cache="cache"})(Dm||(Dm={}));var Xh=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Ya(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Ya.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Dm.Cache}};/**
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
 */var Zh=class{constructor(e){this.key=e}},eB=class{constructor(e){this.key=e}},Tm=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=Ie(),this.mutatedKeys=Ie(),this.Rl=Qe(e)?Wg(e):Hm(e),this.Al=new Yu(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new Yh,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,g)=>{let w=s.get(d),p=qD(this.query,g)?g:null,N=!!w&&this.mutatedKeys.has(w.key),x=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),z=!1;w&&p?w.data.isEqual(p.data)?N!==x&&(n.track({type:3,doc:p}),z=!0):this.pl(w,p)||(n.track({type:2,doc:p}),z=!0,(c&&this.Rl(p,c)>0||l&&this.Rl(p,l)<0)&&(o=!0)):!w&&p?(n.track({type:0,doc:p}),z=!0):w&&!p&&(n.track({type:1,doc:w}),z=!0,(c||l)&&(o=!0)),z&&(p?(a=a.add(p),i=x?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(Qe(this.query)){let d=[];a.forEach(p=>d.push(p));let g=jD(this.query,d),w=new Yu(Wg(this.query));for(let p of g)w=w.add(p);a.forEach(p=>{w.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),a=w}else{let d=this.yl(this.query);for(;a.size>h;){let g=d==="F"?a.last():a.first();a=a.delete(g.key),i=i.delete(g.key),n.track({type:1,doc:g})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return Qe(e)?Ef(e)?.limit:e.limit||void 0}yl(e){if(Qe(e)){let t=Ef(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Qe(e)){let n=Ef(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(w,p){let N=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ue(20277,{Bt:x})}};return N(w)-N(p)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new Ya(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Yh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=Ie(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new eB(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Zh(n))}),t}vl(e){this.Tl=e.cu,this.Il=Ie();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Ya.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},ro="SyncEngine",bm=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Am=class{constructor(e){this.key=e,this.Cl=!1}},vm=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new Dn(o=>TD(o),fB),this.Ml=new Map,this.Nl=new Set,this.Bl=new $e(se.comparator),this.Ll=new Map,this.$l=new zu,this.Ul={},this.kl=new Map,this.Ql=ts.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function QR(r,e,t=!0){let n=wB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await cT(n,e,t,!0),s}async function YR(r,e){let t=wB(r);await cT(t,e,!0,!1)}async function cT(r,e,t,n){let s=await $h(r.localStore,Qe(e)?e:tn(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await dC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&yB(r.remoteStore,s),o}async function dC(r,e,t,n,s){r.Kl=(d,g,w)=>(async function(N,x,z,te){let Y=x.view.dl(z);Y.Xa&&(Y=await Bm(N.localStore,x.query,!1).then(({documents:R})=>x.view.dl(R,Y)));let oe=te&&te.targetChanges.get(x.targetId),we=te&&te.targetMismatches.get(x.targetId)!=null,fe=x.view.applyChanges(Y,N.isPrimaryClient,oe,we);return Sm(N,x.targetId,fe.Sl),fe.snapshot})(r,d,g,w);let i=await Bm(r.localStore,e,!0),a=new Tm(e,i.cu),o=a.dl(i.documents),c=Su.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);Sm(r,t,l.Sl);let h=new bm(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function XR(r,e,t){let n=he(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!fB(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Wa(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Qa(n.remoteStore,s.targetId),Xa(n,s.targetId)}).catch(cs)):(Xa(n,s.targetId),await Wa(n.localStore,s.targetId,!0))}async function ZR(r,e){let t=he(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Qa(t.remoteStore,n.targetId))}async function eP(r,e,t){let n=mC(r);try{let s=await(function(a,o){let c=he(a),l=He.now(),h=o.reduce((w,p)=>w.add(p.key),Ie()),d,g;return c.persistence.runTransaction("Locally write mutations","readwrite",w=>{let p=ut(),N=Ie();return c.su.getEntries(w,h).next(x=>{p=x,p.forEach((z,te)=>{te.isValidDocument()||(N=N.add(z))})}).next(()=>c.localDocuments.getOverlayedDocuments(w,p)).next(x=>{d=x;let z=[];for(let te of o){let Y=aS(te,d.get(te.key).overlayedDocument);Y!=null&&z.push(new In(te.key,Y,TI(Y.value.mapValue),Kt.exists(!0)))}return c.mutationQueue.addMutationBatch(w,l,z,o)}).next(x=>{g=x;let z=x.applyToLocalDocumentSet(d,N);return c.documentOverlayCache.saveOverlays(w,x.batchId,z)})}).then(()=>({batchId:g.batchId,changes:HI(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new $e(Ee)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l})(n,s.batchId,t),await hs(n,s.changes),await to(n.remoteStore)}catch(s){let i=hC(s,"Failed to persist write");t.reject(i)}}async function lT(r,e){let t=he(r);try{let n=await xR(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(ee(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?ee(a.Cl,14607):s.removedDocuments.size>0&&(ee(a.Cl,42227),a.Cl=!1))}),await hs(t,n,e)}catch(n){await cs(n)}}function Ww(r,e,t){let n=he(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),(function(a,o){let c=he(a);c.onlineState=o;let l=!1;c.queries.forEach((h,d)=>{for(let g of d.zc)g.Zc(o)&&(l=!0)}),l&&BC(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function tP(r,e,t){let n=he(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new $e(se.comparator);a=a.insert(i,Tt.newNoDocument(i,pe.min()));let o=Ie().add(i),c=new ka(pe.min(),new Map,new $e(Ee),a,ut(),o);await lT(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),gC(n)}else await Wa(n.localStore,e,!1).then(()=>Xa(n,e,t)).catch(cs)}async function nP(r,e){let t=he(r),n=e.batch.batchId;try{let s=await OR(t.localStore,e);pC(t,n,null),fC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await hs(t,s)}catch(s){await cs(s)}}async function rP(r,e,t){let n=he(r);try{let s=await(function(a,o){let c=he(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let h;return c.mutationQueue.lookupMutationBatch(l,o).next(d=>(ee(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(l,d))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,h,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,h)).next(()=>c.localDocuments.getDocuments(l,h))})})(n.localStore,e);pC(n,e,t),fC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await hs(n,s)}catch(s){await cs(s)}}function fC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function pC(r,e,t){let n=he(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function Xa(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||hT(r,n)})}function hT(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Qa(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),gC(r))}function Sm(r,e,t){for(let n of t)n instanceof Zh?(r.$l.addReference(n.key,e),sP(r,n)):n instanceof eB?(Q(ro,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||hT(r,n.key)):ue(19791,{Gl:n})}function sP(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(Q(ro,"New document in limbo: "+t),r.Nl.add(n),gC(r))}function gC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new se(Se.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Am(t)),r.Bl=r.Bl.insert(t,n),yB(r.remoteStore,new Ni(tn(eo(t.path)),n,"TargetPurposeLimboResolution",Nt.Lr))}}async function hs(r,e,t){let n=he(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=cm.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=he(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>M.forEach(l,g=>M.forEach(g.Ua,w=>h.persistence.referenceDelegate.addReference(d,g.targetId,w)).next(()=>M.forEach(g.ka,w=>h.persistence.referenceDelegate.removeReference(d,g.targetId,w)))))}catch(d){if(!ls(d))throw d;Q(oC,"Failed to update sequence numbers: "+d)}for(let d of l){let g=d.targetId;if(!d.fromCache){let w=h.nu.get(g),p=w.snapshotVersion,N=w.withLastLimboFreeSnapshotVersion(p);h.nu=h.nu.insert(g,N)}}})(n.localStore,i))}async function iP(r,e){let t=he(r);if(!t.currentUser.isEqual(e)){Q(ro,"User change. New user:",e.toKey());let n=await zD(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new Z(H.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await hs(t,n.ou)}}function aP(r,e){let t=he(r),n=t.Ll.get(e);if(n&&n.Cl)return Ie().add(n.key);{let s=Ie(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function oP(r,e){let t=he(r),n=await Bm(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&Sm(t,e.targetId,s.Sl),s}async function uP(r,e){let t=he(r);return dm(t.localStore,e).then(n=>hs(t,n))}async function cP(r,e,t,n){let s=he(r),i=await(function(o,c){let l=he(o),h=he(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",d=>h.rs(d,c).next(g=>g?l.localDocuments.getDocuments(d,g):M.resolve(null)))})(s.localStore,e);i!==null?(t==="pending"?await to(s.remoteStore):t==="acknowledged"||t==="rejected"?(pC(s,e,n||null),fC(s,e),(function(o,c){he(he(o).mutationQueue).cs(c)})(s.localStore,e)):ue(6720,"Unknown batchState",{jl:t}),await hs(s,i)):Q(ro,"Cannot apply mutation batch with id: "+e)}async function lP(r,e){let t=he(r);if(wB(t),mC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await Qw(t,n.toArray());t.ql=!0,await mm(t.remoteStore,!0);for(let i of s)yB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(Xa(t,a),Wa(t.localStore,a,!0))),Qa(t.remoteStore,a)}),await s,await Qw(t,n),(function(a){let o=he(a);o.Ll.forEach((c,l)=>{Qa(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new $e(se.comparator)})(t),t.ql=!1,await mm(t.remoteStore,!1)}}async function Qw(r,e,t){let n=he(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await $h(n.localStore,Qe(c[0])?c[0]:tn(c[0]));for(let l of c){let h=n.Ol.get(l),d=await oP(n,h);d.snapshot&&i.push(d.snapshot)}}else{let l=await QD(n.localStore,a);o=await $h(n.localStore,l),await dC(n,BT(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function BT(r){return rr(r)?r:VI(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function hP(r){return(function(t){return he(he(t).persistence).La()})(he(r).localStore)}async function BP(r,e,t,n){let s=he(r);if(s.ql)return void Q(ro,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(Qe(i[0]))switch(ur(i[0])){case"collection_group":case"collection":a=await dm(s.localStore,_D(i[0]));break;case"documents":a=await(function(l,h){let d=he(l),g=Ie(...bh(h).map(w=>se.fromPath(w)));return d.persistence.runTransaction("Get documents for pipeline","readonly",w=>d.su.getEntries(w,g)).then(w=>w)})(s.localStore,i[0]);break;default:ln(""),a=zs()}else a=await dm(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=ka.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ge.EMPTY_BYTE_STRING);await hs(s,a,o);break}case"rejected":await Wa(s.localStore,e,!0),Xa(s,e,n);break;default:ue(64155,t)}}async function dP(r,e,t){let n=wB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){Q(ro,"Adding an already active target "+s);continue}let i=await QD(n.localStore,s),a=await $h(n.localStore,i);await dC(n,BT(i),a.targetId,!1,a.resumeToken),yB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await Wa(n.localStore,s,!1).then(()=>{Qa(n.remoteStore,s),Xa(n,s)}).catch(cs)}}function wB(r){let e=he(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=lT.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=aP.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=tP.bind(null,e),e.Fl.yr=zR.bind(null,e.eventManager),e.Fl.Wl=WR.bind(null,e.eventManager),e}function mC(r){let e=he(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=nP.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=rP.bind(null,e),e}var rs=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=BB(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return JD(this.persistence,new qh,e.initialUser,this.serializer)}Hl(e){return new Wu(Hh.Jo,this.serializer)}zl(e){return new Qh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};rs.provider={build:()=>new rs};var tB=class extends rs{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){ee(this.persistence.referenceDelegate instanceof jh,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new ph(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new Wu(n=>jh.Jo(n,t),this.serializer)}},Xu=class extends rs{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await mC(this.Xl.syncEngine),await to(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return JD(this.persistence,new qh,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new ph(n,e.asyncQueue,t)}Zl(e,t){let n=new _m(t,this.persistence);return new Em(e.asyncQueue,n)}Hl(e){let t=aC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?$t.withCacheSize(this.cacheSizeBytes):$t.DEFAULT;return new um(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,aT(),Hl(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Qh}},nB=class extends Xu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof yu&&(this.sharedClientState.syncEngine={$c:cP.bind(null,t),Uc:BP.bind(null,t),kc:dP.bind(null,t),La:hP.bind(null,t),Lc:uP.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await lP(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=aT();if(!yu.En(t))throw new Z(H.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=aC(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new yu(t,e.asyncQueue,n,e.clientId,e.initialUser)}},ss=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Ww(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=iP.bind(null,this.syncEngine),await mm(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Im})()}createDatastore(e){let t=BB(e.databaseInfo.databaseId),n=NS(e.databaseInfo);return kS(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new pm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>Ww(this.syncEngine,t,0),(function(){return ch.En()?new ch:new tp})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,h){let d=new vm(s,i,a,o,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=he(t);Q($n,"RemoteStore shutting down."),n.vu.add(5),await cc(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};ss.provider={build:()=>new ss};/**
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
 */var is="FirestoreClient",Rm=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=Ct.UNAUTHENTICATED,this.clientId=Ea.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{Q(is,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(Q(is,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new cn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=hC(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Df(r,e){r.asyncQueue.verifyOperationInProgress(),Q(is,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await zD(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function Yw(r,e){r.asyncQueue.verifyOperationInProgress();let t=await fP(r);Q(is,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>$w(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>$w(e.remoteStore,s)),r._onlineComponents=e}async function fP(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){Q(is,"Using user provided OfflineComponentProvider");try{await Df(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===H.FAILED_PRECONDITION||s.code===H.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;ln("Error using user provided cache. Falling back to memory cache: "+t),await Df(r,new rs)}}else Q(is,"Using default OfflineComponentProvider"),await Df(r,new tB(void 0));return r._offlineComponents}async function dT(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(Q(is,"Using user provided OnlineComponentProvider"),await Yw(r,r._uninitializedComponentsProvider._online)):(Q(is,"Using default OnlineComponentProvider"),await Yw(r,new ss))),r._onlineComponents}function pP(r){return dT(r).then(e=>e.syncEngine)}async function Pm(r){let e=await dT(r),t=e.eventManager;return t.onListen=QR.bind(null,e.syncEngine),t.onUnlisten=XR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=YR.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=ZR.bind(null,e.syncEngine),t}function fT(r,e,t,n){let s=new Jh(n),i=new Xh(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>oT(await Pm(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>uT(await Pm(r),i))}}function pT(r,e,t={}){let n=new cn;return r.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,c,l){let h=new Jh({next:g=>{h.Lu(),a.enqueueAndForget(()=>uT(i,d));let w=g.docs.has(o);!w&&g.fromCache?l.reject(new Z(H.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&g.fromCache&&c&&c.source==="server"?l.reject(new Z(H.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(g)},error:g=>l.reject(g)}),d=new Xh(eo(o.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return oT(i,d)})(await Pm(r),r.asyncQueue,e,t,n)),n.promise}function gT(r,e){let t=new cn;return r.asyncQueue.enqueueAndForget(async()=>eP(await pP(r),e,t)),t.promise}/**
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
 */var CC=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ct(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new gP(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(pr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},gP=class extends CC{data(){return super.data()}};/**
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
 */var rB=class{convertValue(e,t="none"){switch(st(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(Ur(e))return this.convertToInt32Value(e.mapValue);if(Bn(e))return this.convertToDecimal128Value(e.mapValue)}return qe(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(wn(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Ti.instance();case 1:return bi.instance();default:throw ue(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return os(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[fi].arrayValue?.values?.map(n=>qe(n.doubleValue));return new nn(t)}convertToBsonObjectId(e){let t=e.fields?.[pi]?.stringValue??"";return new Oa(t)}convertToBytesWithSubtype(e){let t=e.fields?.[ba],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=wn(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Hn(Ge.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[ir],n=Number(t?.mapValue?.fields?.[Iu]?.integerValue),s=Number(t?.mapValue?.fields?.[Du]?.integerValue);return new xa(n,s)}convertToRegexValue(e){let t=e.fields?.[Fn]?.mapValue?.fields?.[Da]?.stringValue??"",n=e.fields?.[Fn]?.mapValue?.fields?.[Ta]?.stringValue??"";return new Va(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[us]?.integerValue);return new Ma(t)}convertToDecimal128Value(e){let t=e.fields?.[hr]?.stringValue??"";return new La(t)}convertGeoPoint(e){return new ar(qe(e.latitude),qe(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=rc(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(wa(e));default:return null}}convertTimestamp(e){let t=lr(e);return new He(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=Se.fromString(e);ee(eD(n),9688,{name:e});let s=new Gr(n.get(1),n.get(3)),i=new se(n.popFirst(5));return s.isEqual(t)||Ze(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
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
 */var Xw="AsyncQueue",sB=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new hh(this,"async_queue_retry"),this.TE=()=>{let n=Hl();n&&Q(Xw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Hl();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Hl();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new cn;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!ls(e))throw e;Q(Xw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,Ze("INTERNAL UNHANDLED ERROR: ",Zw(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Cm.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&ue(47125,{dE:Zw(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function Zw(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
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
 */var as=class extends Jm{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new sB,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new sB(e),this._firestoreClient=void 0,await e}}};function EC(r,e,t){t||(t=Kl);let n=Ji(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(Cn(i,e))return s;throw new Z(H.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Z(H.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<oD)throw new Z(H.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&vs(e.host)&&kc(e.host),n.initialize({options:e,instanceIdentifier:t})}function lc(r){if(r._terminated)throw new Z(H.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||mP(r),r._firestoreClient}function mP(r){let e=r._freezeSettings(),t=xS(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new Rm(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function _C(r){if(r._initialized&&!r._terminated)throw new Z(H.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new cn;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(n){if(!Jr.En())return Promise.resolve();let s=n+KD;await Jr.delete(s)})(aC(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function yC(r){return KE(r.app,"firestore",r._databaseId.database),r._delete()}/**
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
 */var Zu=class extends rB{constructor(e){super(),this.firestore=e}convertBytes(e){return new Hn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ct(this.firestore,null,t)}};/**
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
 */var Fr=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Vr=class r extends CC{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new li(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(pr("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Z(H.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Vr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Vr._jsonSchema={type:et("string",Vr._jsonSchemaVersion),bundleSource:et("string","DocumentSnapshot"),bundleName:et("string"),bundle:et("string")};var li=class extends Vr{data(e={}){return super.data(e)}},hi=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Fr(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new li(this._firestore,this._userDataWriter,n.key,n,new Fr(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Z(H.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{Qe(s._snapshot.query)?Wg(s._snapshot.query):Hm(s.query._query);let c=new li(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Fr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new li(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Fr(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),h=a.indexOf(o.doc.key)),{type:CP(o.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Z(H.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ea.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function CP(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ue(61501,{type:r})}}/**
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
 */hi._jsonSchemaVersion="firestore/querySnapshot/1.0",hi._jsonSchema={type:et("string",hi._jsonSchemaVersion),bundleSource:et("string","QuerySnapshot"),bundleName:et("string"),bundle:et("string")};/**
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
 */function EP(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new Z(H.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var hc=class{},IC=class extends hc{};function IT(r,e,...t){let n=[];e instanceof hc&&n.push(e),n=n.concat(t),(function(i){let a=i.filter(c=>c instanceof DC).length,o=i.filter(c=>c instanceof IB).length;if(a>1||a>0&&o>0)throw new Z(H.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}var IB=class r extends IC{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return TT(e._query,t),new Ai(e.firestore,e.converter,lB(e._query,t))}_parse(e){let t=zm(e.firestore);return(function(i,a,o,c,l,h,d){let g;if((function(N,x){if(typeof N=="number"&&isNaN(N)&&x!=="=="&&x!=="!="&&x!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(N===null&&x!=="=="&&x!=="!="&&x!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(d,h),l.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new Z(H.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){ET(d,h);let p=[];for(let N of d)p.push(CT(c,i,N));g={arrayValue:{values:p}}}else g=CT(c,i,d)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||ET(d,h),g=dD(o,a,d,h==="in"||h==="not-in");return ve.create(l,h,g)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function DT(r,e,t){let n=e,s=pr("where",r);return IB._create(s,n,t)}var DC=class r extends hc{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Oe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)TT(a,c),a=lB(a,c)})(e._query,t),new Ai(e.firestore,e.converter,lB(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function CT(r,e,t){if(typeof(t=ze(t))=="string"){if(t==="")throw new Z(H.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Um(e)&&t.indexOf("/")!==-1)throw new Z(H.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(Se.fromString(t));if(!se.isDocumentKey(n))throw new Z(H.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return gi(r,new se(n))}if(t instanceof ct)return gi(r,t._key);throw new Z(H.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${tc(t)}.`)}function ET(r,e){if(!Array.isArray(r)||r.length===0)throw new Z(H.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function TT(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Z(H.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Z(H.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}/**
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
 */function _T(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}var TC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=_P(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function bT(r){return new TC(r)}var bC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ss.provider,this._offlineComponentProvider={build:t=>new Xu(t,e?.cacheSizeBytes,this.forceOwnership)}}},AC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ss.provider,this._offlineComponentProvider={build:t=>new nB(t,e?.cacheSizeBytes)}}};function _P(r){return new bC(r?.forceOwnership)}function AT(){return new AC}/**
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
 */var vC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=zm(e)}set(e,t,n){this._verifyNotCommitted();let s=wC(e,this._firestore),i=mT(s.converter,t,n),a=lD(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Kt.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=wC(e,this._firestore),a;return a=typeof(t=ze(t))=="string"||t instanceof Di?BD(this._dataReader,"WriteBatch.update",i._key,t,n,s):hD(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Kt.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=wC(e,this._firestore);return this._mutations=this._mutations.concat(new _i(t._key,Kt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Z(H.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function wC(r,e){if((r=ze(r)).firestore!==e)throw new Z(H.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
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
 */function vT(r){r=xi(r,ct);let e=xi(r.firestore,as),t=lc(e);return pT(t,r._key).then(n=>ST(e,r,n))}function DB(r,...e){r=ze(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||_T(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(_T(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof ct)a=xi(r.firestore,as),o=eo(r._key.path),i={next:l=>{e[n]&&e[n](ST(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=xi(r,Ai);a=xi(l.firestore,as),o=l._query;let h=new Zu(a);i={next:d=>{e[n]&&e[n](new hi(a,h,l,d))},error:e[n+1],complete:e[n+2]},EP(r._query)}let c=lc(a);return fT(c,o,s,i)}function yP(r,e){let t=lc(r);return gT(t,e)}function ST(r,e,t){let n=t.docs.get(e._key),s=new Zu(r);return new Vr(r,s,e._key,n,new Fr(t.hasPendingWrites,t.fromCache),e.converter)}function RT(r){return r=xi(r,as),lc(r),new vC(r,e=>yP(r,e))}/**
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
 */var yT="@firebase/firestore",wT="4.21.0";(function(e,t=!0){eI(Sr),vr(new rn("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new as(new ah(n.getProvider("auth-internal")),new uh(a,n.getProvider("app-check-internal")),hI(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),En(yT,wT,e),En(yT,wT,"esm2020")})();var Fe=r=>document.getElementById(r),re=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),TB=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),so=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),ds=r=>{let[e,t,n]=r.split("-").map(Number);return new Date(e,t-1,n)},Je=()=>so(new Date),Bc=(r,e)=>{let t=ds(r);return t.setDate(t.getDate()+e),so(t)},mr=["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],dc=[1,2,3,4,5,6,0],NC=["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],PC=r=>{let e=ds(r);return e.getDate()+" "+NC[e.getMonth()].slice(0,3)+" "+e.getFullYear()},fc=r=>mr[ds(r).getDay()]+", "+PC(r),Kn=r=>{let[e,t]=(r||"0:0").split(":").map(Number);return e*60+t},SC=r=>{let[e,t]=r.split(":").map(Number);return(e%12||12)+"."+String(t).padStart(2,"0")+(e<12?" pagi":e<14?" tengah hari":e<19?" petang":" malam")},RC=(r,e)=>Math.round((Kn(e)-Kn(r))/60*100)/100,Tn=r=>String(Math.round(r*100)/100),fn=r=>"RM "+(r/100).toLocaleString("en-MY",{minimumFractionDigits:2,maximumFractionDigits:2}),Bs=(r,e)=>(r||"").localeCompare(e||""),bB={hadir:"Hadir",lewat:"Lewat",tidak:"Tidak hadir",batal:"Kelas batal"},PT=["Tidak suka","Kurang suka","Biasa","Suka","Suka sangat"],wP="Pusat Tuisyen Sinergi Gemilang",NT=[["utama","Ringkasan"],["guru","Guru"],["jadual","Kelas & jadual"],["hadir","Kehadiran"],["bayar","Bayaran"],["prestasi","Prestasi"],["tetapan","Tetapan"]],IP=["Bayaran dikira mengikut jam mengajar yang dihadiri, berdasarkan kadar sejam yang dinyatakan di atas.","Sesi yang tidak dihadiri tidak dibayar. Jika kelas diambil oleh guru ganti, bayaran sesi itu diberikan kepada guru ganti.","Kelas gabungan, iaitu beberapa tahap yang diajar serentak, dikira sebagai satu sesi.","Tutor hendaklah memaklumkan pihak pusat seawal mungkin jika tidak dapat hadir, supaya guru ganti dapat diatur.","Tutor hendaklah hadir tepat pada masanya dan membuat persediaan mengajar yang mencukupi.","Maklumat pelajar dan ibu bapa adalah sulit dan tidak boleh didedahkan kepada pihak lain.","Jadual kelas boleh dipinda mengikut keperluan pusat dengan makluman awal kepada tutor.","Pelantikan ini boleh ditamatkan oleh mana-mana pihak dengan notis bertulis 14 hari."],pc=r=>{let e=ds(r);return e.getDate()+" "+NC[e.getMonth()]+" "+e.getFullYear()},kT=null,OT=()=>kT??=new Promise((r,e)=>{let t=document.createElement("script");t.src="surat.js",t.onload=()=>r(self.jspdf.jsPDF),t.onerror=()=>{kT=null,t.remove(),e(Error())},document.head.append(t)});function DP(r,e){let t=new r({unit:"mm",format:"a4"}),n=22,s=166,i=297,a=0,o=(p,N=11,x="#1b1a38")=>{t.setFont("helvetica",p?"bold":"normal"),t.setFontSize(N),t.setTextColor(x)},c=p=>{a+p>i-22&&(t.addPage(),a=24)},l=(p,{b:N=0,z:x=11,x:z=n,w:te=s,jarak:Y=3,c:oe}={})=>{o(N,x,oe);let we=x*.48;for(let fe of t.splitTextToSize(String(p),te))c(we),t.text(fe,z,a),a+=we;a+=Y};t.addImage(self.LOGO_SURAT,"JPEG",n,12,30,25.9),o(1,17,"#14573a");let h=t.splitTextToSize(e.pusat,s-36);t.text(h,n+36,20),o(0,9.5,"#45445e");{let p=26+(h.length-1)*7;for(let N of[...t.splitTextToSize(e.alamatP||"",s-36),[e.telP&&"Tel: "+e.telP,e.emelP].filter(Boolean).join("   "),[e.webP,e.daftar&&"No. pendaftaran: "+e.daftar].filter(Boolean).join("   ")].flatMap(x=>x?t.splitTextToSize(x,s-36):[]))t.text(N,n+36,p),p+=4.4;a=Math.max(42,p)}if(t.setFillColor("#14573a"),t.rect(n,a,s,1.1,"F"),t.setFillColor("#f9ed12"),t.rect(n,a+1.1,s,.7,"F"),a+=11,o(0),t.text("Rujukan: "+e.ruj,n,a),t.text("Tarikh: "+pc(e.tarikh),n+s,a,{align:"right"}),a+=11,l(e.nama,{b:1,jarak:.4}),e.ic&&l("No. KP: "+e.ic,{jarak:.4}),e.alamat)for(let p of e.alamat.split(`
`))l(p,{jarak:.4});a+=6,l("Tuan/Puan,",{jarak:4}),l("SURAT PELANTIKAN SEBAGAI "+e.jawatan.toUpperCase(),{b:1,z:12.5,jarak:4}),l("Dengan hormatnya perkara di atas dirujuk.",{jarak:3.5}),l(`2.  Sukacita dimaklumkan bahawa ${e.pusat} melantik tuan/puan sebagai ${e.jawatan} mulai ${pc(e.mula)}${e.tamat?" hingga "+pc(e.tamat):""}. Butiran pelantikan adalah seperti berikut:`,{jarak:4});let d=(p,N)=>{o(0,10.5);let x=t.splitTextToSize(N,s-58),z=Math.max(1,x.length)*5+3.4;c(z),t.setDrawColor("#cde3d7"),t.setLineWidth(.25),t.line(n,a+z-4.6,n+s,a+z-4.6),o(1,10.5),t.text(p,n+1,a),o(0,10.5),t.text(x,n+56,a),a+=z+.8};d("Jawatan",e.jawatan),e.subjek&&d("Subjek",e.subjek),d("Tarikh mula",pc(e.mula)),e.tamat&&d("Tarikh tamat",pc(e.tamat));for(let[p,N]of e.kadar)d(p,N);a+=4;let g=3;if(e.kelas.length){c(24),l(`${g++}.  Kelas yang ditugaskan setakat tarikh surat ini:`,{jarak:2.5});let p=()=>{t.setFillColor("#14573a"),t.rect(n,a-4.6,s,6.8,"F"),o(1,10,"#ffffff"),t.text("Hari",n+2,a),t.text("Masa",n+28,a),t.text("Kelas",n+86,a),a+=7.4};p();for(let[N,x,z]of e.kelas){o(0,10);let te=t.splitTextToSize(z,s-88),Y=te.length*4.8+2.4;a+Y>i-22&&(t.addPage(),a=24,p(),o(0,10)),t.text(N,n+2,a),t.text(x,n+28,a),t.text(te,n+86,a),t.setDrawColor("#cde3d7"),t.line(n,a+Y-4.7,n+s,a+Y-4.7),a+=Y+.4}a+=5}c(20),l(`${g++}.  Pelantikan ini tertakluk kepada terma berikut:`,{jarak:2}),e.terma.forEach((p,N)=>{o(0,10.5);let x=t.splitTextToSize(p,s-14);c(x.length*5),t.text(`(${String.fromCharCode(97+N%26)})`,n+4,a),t.text(x,n+13,a),a+=x.length*5+1.4}),a+=3,l(`${g}.  Sila tandatangan ruangan penerimaan di bawah dan kembalikan satu salinan kepada pihak pusat. Kerjasama tuan/puan didahului dengan ucapan terima kasih.`,{jarak:5}),c(48),l("Yang benar,",{jarak:18}),t.setDrawColor("#1b1a38"),t.setLineWidth(.3),t.line(n,a,n+70,a),a+=5,l(e.tt||"Nama:",{b:!!e.tt,jarak:.3}),l(e.ttJ||"Jawatan:",{jarak:.3}),l(e.pusat,{jarak:9}),c(62),t.setDrawColor("#14573a"),t.setLineWidth(.4),t.rect(n,a-2,s,56),a+=5,l("PENERIMAAN PELANTIKAN",{b:1,x:n+5,w:s-10,jarak:2}),l(`Saya, ${e.nama}${e.ic?" (No. KP: "+e.ic+")":""}, menerima pelantikan ini dan bersetuju dengan terma yang dinyatakan di atas.`,{x:n+5,w:s-10,z:10.5,jarak:17}),t.setDrawColor("#1b1a38"),t.setLineWidth(.3),t.line(n+5,a,n+75,a),t.line(n+100,a,n+s-5,a),a+=5,o(0,10),t.text("Tandatangan",n+5,a),t.text("Tarikh",n+100,a);let w=t.getNumberOfPages();for(let p=1;p<=w;p++)t.setPage(p),o(0,8.5,"#6b6a80"),t.text(e.ruj,n,i-10),t.text(`Muka surat ${p} daripada ${w}`,n+s,i-10,{align:"right"});return t.output("blob")}function xT({db:r,me:e,akses:t}){let n={hrGuru:new Map,hrKelas:new Map,hrSesi:new Map,hrPrestasi:new Map,hrTetapan:new Map},s={},i={},a=()=>NT.some(([m])=>m===location.hash.slice(1))?location.hash.slice(1):"utama",o=m=>{c=m,a()!==m&&(location.hash=m),At(),scrollTo(0,0)},c=a(),l="aktif",h="",d=Je(),g=Je().slice(0,7),w=null,p=0,N="bulan",x=Je().slice(0,7),z=Je(),te=Bc(Je(),-100).slice(0,8)+"01",Y=()=>{let m=n.hrTetapan.get("pusat")||{},I=n.hrTetapan.get("surat")||{};return{P:{...m,nama:m.nama||wP,alamat:m.alamat??I.alamat??"",tel:m.tel??I.tel??"",daftar:m.daftar??I.daftar??""},T:{...I,jawatan:I.jawatan||"Pengurus",jawatanT:I.jawatanT||"Tutor Sambilan",awalan:I.awalan||"PTSG/TUTOR",terma:I.terma?.length?I.terma:IP}}},oe=(m,I)=>Li(r,"data",e,m,I);function we(m){i[m]?.(),s[m]={ok:!1,pend:!1};let I=ac(r,"data",e,m);i[m]=DB(m==="hrSesi"?IT(I,DT("tarikh",">=",te)):I,{includeMetadataChanges:!0},b=>{n[m]=new Map(b.docs.map(_=>[_.id,_.data()])),s[m]={ok:!b.metadata.fromCache,pend:b.metadata.hasPendingWrites},vn()},b=>{s[m]={ok:!1,pend:!1,ralat:b.code},vn()})}let fe=m=>{m<te&&(te=m.slice(0,8)+"01",i.hrSesi&&we("hrSesi"))};function R(){i.hrGuru||Object.keys(n).forEach(we)}let A=m=>{Fe("hrMsg").textContent=m};function v(m,I){let b=RT(r);m.forEach(_=>_(b)),I&&A(I),b.commit().catch(_=>A(_.code==="permission-denied"?"Ditolak: akaun ini tiada akses untuk mengubah data guru.":"Tidak dapat menyimpan ("+_.code+"). Cuba lagi."))}function O(){let m=new Map(t().map(b=>[b.emel,b])),I=[];for(let[b,_]of n.hrGuru){let E=_.emel&&m.get(_.emel);E&&m.delete(_.emel),I.push({..._,id:b,akses:!!E,aktif:E?!!E.aktif:_.aktif!==!1,lengkap:!0})}for(let b of m.values())I.push({id:b.emel,emel:b.emel,nama:b.nama||b.emel,akses:!0,aktif:!!b.aktif,lengkap:!1});return I.sort((b,_)=>Bs(b.nama,_.nama))}let S=[],L=m=>S.find(I=>I.id===m),T=m=>L(m)?.nama||(m?"Guru dipadam":"Belum ditugaskan"),je=()=>[...n.hrKelas].map(([m,I])=>({...I,id:m,hari:I.hari||[]})).sort((m,I)=>Bs(m.mula,I.mula)||Bs(m.nama,I.nama)),bn=(m,I)=>Kn(m.mula)<Kn(I.tamat)&&Kn(I.mula)<Kn(m.tamat),oo={rendah:"Sekolah rendah",menengah:"Sekolah menengah"},Cc=m=>oo[m.tahap]?m.tahap:/tingkatan|menengah/i.test(m.nama||"")?"menengah":"rendah",pn=(m,I)=>(I==="menengah"?m?.kadarM||m?.kadar:m?.kadar||m?.kadarM)||0,fs=m=>De("fP","Kadar bayaran",`<select id="fP">${Object.entries(oo).map(([I,b])=>`<option value="${I}"${I===m?" selected":""}>${b}</option>`).join("")}</select>`,"full"),ps=(m,I)=>m.mula===I.mula&&m.tamat===I.tamat,uo=(m,I)=>m.guru?I.filter(b=>b.id!==m.id&&b.guru===m.guru&&b.hari.some(_=>m.hari.includes(_))&&bn(b,m)):[],Mi=(m,I)=>uo(m,I).filter(b=>!ps(b,m)),co=(m,I)=>uo(m,I).filter(b=>ps(b,m)),Jn=m=>{let I=m.indexOf(" \xB7 ");return I<0?[m,""]:[m.slice(0,I),m.slice(I+3)]},An=m=>{if(m.length<2)return m[0]||"";let I=m.map(Jn),b=I[0][1];if(!b||I.some(E=>E[1].toLowerCase()!==b.toLowerCase()))return m.join(" + ");let _=I.map(E=>E[0].match(/^(.*\S) (\d+)$/));return(_.every(E=>E&&E[1]===_[0][1])?_[0][1]+" "+_.map(E=>E[2]).join(", "):I.map(E=>E[0]).join(", "))+" \xB7 "+b},gs=(m,I)=>{let b=new Map;for(let _ of dc)for(let E of I)if(E.guru===m&&E.hari.includes(_)){let U=_+" "+E.mula+" "+E.tamat;(b.get(U)||b.set(U,{h:_,mula:E.mula,tamat:E.tamat,K:[]}).get(U)).K.push(E)}return[...b.values()]},lo=(m,I)=>gs(m,I).map(b=>({...b,C:I.filter(_=>!L(_.guru)?.aktif&&_.guru!==m&&_.hari.length===1&&_.hari[0]===b.h&&ps(_,b)&&!/^private/i.test(_.nama)&&b.K.some(E=>Jn(E.nama)[1]&&Jn(E.nama)[1].toLowerCase()===Jn(_.nama)[1].toLowerCase()))})).filter(b=>b.C.length);function zn(m){let I=new Map;for(let b of m){let _=b.luar||!b.guru?b.id:[b.tarikh,b.guru,b.mula,b.tamat,b.status,b.ganti].join("|");(I.get(_)||I.set(_,[]).get(_)).push(b)}return[...I.values()].map(b=>{let _=b.find(E=>!E.gabung)||b[0];return{..._,utama:_.id,id:b.map(E=>E.id).join(","),nama:An(b.map(E=>E.nama)),bil:b.length}})}function Cr(m,I=je(),b=null){let _=ds(m).getDay(),E=[],U=new Set;b??=[...n.hrSesi].filter(([,J])=>J.tarikh===m);let X=new Map(b),_e=(J,K,ye)=>{let Ce=K?.status?K:ye,Me={id:J,tarikh:m,kelas:ye?.id||K?.kelas||"",nama:K?.status?K.nama:ye.nama,guru:Ce.guru||"",mula:Ce.mula,tamat:Ce.tamat,luar:!!K?.luar,ganti:K?.ganti||"",tanda:!!K?.status,tahap:Cc(Ce)};Me.status=K?.status||"",Me.jam=K&&K.mula===Me.mula&&K.tamat===Me.tamat?K.jam:RC(Me.mula,Me.tamat),Me.ajar=Me.status==="hadir"||Me.status==="lewat"?Me.guru:Me.status==="tidak"?Me.ganti:"",Me.kadar=K?.kadar&&K.kadarGuru===Me.ajar?K.kadar:pn(L(Me.ajar),Me.tahap),Me.sen=Me.ajar?Math.round(Me.jam*Me.kadar*100):0,U.add(J),E.push(Me)};for(let J of I)if(J.hari.includes(_)&&(!J.sejak||J.sejak<=m)){let K=m+"_"+J.id;_e(K,X.get(K),J)}for(let[J,K]of b)!U.has(J)&&K.status&&_e(J,K,null);E.sort((J,K)=>Bs(J.mula,K.mula)||Bs(J.nama,K.nama));for(let J of E){let K=J.ajar?E.filter(ye=>ye.ajar===J.ajar&&ps(ye,J)).reduce((ye,Ce)=>Ce.kadar>ye.kadar?Ce:ye):J;J.gabung=K===J?"":K.nama,J.kira=J.ajar&&K===J?J.jam:0,K!==J&&(J.sen=0)}return E}function ho(m,I){let b=je(),_=new Map,E=[];for(let U of n.hrSesi){let X=U[1].tarikh;X>=m&&X<=I&&(_.get(X)||_.set(X,[]).get(X)).push(U)}for(let U=m;U<=I;U=Bc(U,1))E.push(...Cr(U,b,_.get(U)||[]));return E}function ms(m,I,b){let _={...m,...I},E=_.status==="hadir"||_.status==="lewat"?_.guru:_.status==="tidak"?_.ganti:"",U=n.hrSesi.get(m.id),X=E?U?.kadar&&U.kadarGuru===E?U.kadar:pn(L(E),_.tahap):0,_e={tarikh:_.tarikh,kelas:_.kelas,nama:_.nama,guru:_.guru,mula:_.mula,tamat:_.tamat,status:_.status,ganti:_.ganti||"",tahap:_.tahap,jam:_.jam,kadar:X,kadarGuru:X?E:"",luar:_.luar};return J=>J.set(oe("hrSesi",m.id),_e)}let Vi=(m,I,b=S.filter(_=>_.aktif||_.id===m))=>`<option value="">${I}</option>`+b.map(_=>`<option value="${re(_.id)}"${_.id===m?" selected":""}>${re(_.nama)}${_.aktif?"":" (tidak aktif)"}</option>`).join("")+(m&&!L(m)?`<option value="${re(m)}" selected>Guru dipadam</option>`:"");function Bo(m,I){let b=S.filter(_=>_.aktif&&_.id!==m.guru||_.id===m.ganti);return`<select data-ganti="${re(m.id)}" data-f="ganti${re(m.id)}" aria-label="Guru ganti untuk ${re(m.nama)}, ${PC(m.tarikh)}"><option value="">Tiada guru ganti</option>`+b.map(_=>{let E=I.some(U=>U.id!==m.id&&bn(U,m)&&!(ps(U,m)&&U.guru===m.guru)&&(U.ajar===_.id||!U.status&&U.guru===_.id));return`<option value="${re(_.id)}"${_.id===m.ganti?" selected":""}>${re(_.nama)}${E?" (ada kelas lain)":""}</option>`}).join("")+(m.ganti&&!L(m.ganti)?`<option value="${re(m.ganti)}" selected>Guru dipadam</option>`:"")+"</select>"}let gn=(m,I)=>`<div class="stat"><b>${m}</b><span>${I}</span></div>`,Ht=(m,I="")=>`<span class="htag ${I}">${m}</span>`,Lt=m=>SC(m.mula)+" \u2013 "+SC(m.tamat),Wn=m=>`<p class="card">${m}</p>`,fo={utama(){let m=Je(),I=Cr(m),b=je(),{L:_,baki:E}=Es(m.slice(0,7)),U=S.filter(K=>K.aktif),X=b.filter(K=>!L(K.guru)?.aktif).length,_e=U.filter(K=>!pn(K)).length,J=[];return E&&J.push([`${E} sesi bulan ini belum ditanda kehadirannya`,'id="hBaki"',"Tanda"]),X&&J.push([`${X} kelas perlu guru`,'data-papar="jadual"',"Tugaskan"]),_e&&J.push([`${_e} guru aktif belum ada kadar sejam`,'data-papar="guru"',"Lengkapkan"]),b.length||J.push(["Belum ada kelas dalam jadual",'data-papar="jadual"',"Tambah kelas"]),`<div class="stats">${gn(U.length,"guru aktif")}${gn(I.length,"kelas hari ini")}${gn(Tn(Math.round(_.reduce((K,ye)=>K+ye.jam,0)*100)/100),"jam mengajar bulan ini")}${gn(fn(_.reduce((K,ye)=>K+ye.sen,0)),"bayaran "+_r(m.slice(0,7))+" setakat ini")}</div>
  <div class="hgrid" style="margin-top:24px">${J.length?`<article class="hkad"><h3>Perlu tindakan</h3><div>${J.map(([K,ye,Ce])=>`<div class="hganti hlaku"><span>${K}</span><button class="hpaut" type="button" ${ye}>${Ce}</button></div>`).join("")}</div></article>`:""}
  <article class="hkad"><h3>Kelas hari ini</h3><div>${zn(I).map(K=>`<div class="hganti hlaku"><div><b>${re(K.nama)}</b><div class="small">${Lt(K)} \xB7 ${re(T(K.guru))}${K.ajar&&K.ajar!==K.guru?", diganti "+re(T(K.ajar)):""}</div></div>${Ht(bB[K.status]||"Belum ditanda",K.status==="hadir"?"ok":K.status==="tidak"?"me":K.status?"am":"")}</div>`).join("")||'<p class="small">Tiada kelas hari ini.</p>'}</div>${I.length?'<div class="acts"><button class="btn" type="button" data-papar="hadir">Tanda kehadiran</button></div>':""}</article></div>`},guru(){let m=je(),I=S.filter(E=>E.aktif),b=S.length-I.length,_=S.filter(E=>l==="semua"||E.aktif===(l==="aktif"));return`<div class="stats">${gn(I.length,"guru aktif")}${gn(b,"guru tidak aktif")}${gn(m.length,"kelas")}${gn(m.filter(E=>!L(E.guru)?.aktif).length,"kelas perlu guru")}</div>
  <div class="hbar"><div class="hchip" role="group" aria-label="Status guru">${[["aktif","Aktif"],["tidak","Tidak aktif"],["semua","Semua"]].map(([E,U])=>`<button type="button" data-tapis="${E}" data-f="t${E}" aria-pressed="${l===E}">${U}</button>`).join("")}</div><button class="btn" type="button" data-borang="guru">Tambah guru</button></div>
  <div class="hgrid">${_.map(E=>{let U=m.filter(K=>K.guru===E.id),X=gs(E.id,m),_e=X.reduce((K,ye)=>K+RC(ye.mula,ye.tamat),0),J=E.aktif?lo(E.id,m):[];return`<article class="hkad"><div class="hkh"><h3>${re(E.nama)}</h3>${E.aktif?Ht("Aktif","ok"):Ht("Tidak aktif")}</div>
   <dl><dt>Subjek</dt><dd>${re(E.subjek)||"\u2013"}</dd><dt>Telefon</dt><dd>${E.tel?`<a href="tel:${re(E.tel.replace(/[^\d+]/g,""))}">${re(E.tel)}</a>`:"\u2013"}</dd><dt>Kadar sejam</dt><dd>${pn(E)?E.kadar&&E.kadarM&&E.kadar!==E.kadarM?`Rendah ${fn(Math.round(E.kadar*100))}<br>Menengah ${fn(Math.round(E.kadarM*100))}`:fn(Math.round(pn(E)*100))+' <span class="small">(rendah dan menengah)</span>':"Belum ditetapkan"}</dd><dt>Kelas</dt><dd>${U.length?Tn(_e)+" jam seminggu":"Belum ditugaskan"}</dd><dt>App bacaan</dt><dd>${E.akses?re(E.emel):"Tiada"}</dd>${E.catatan?`<dt>Catatan</dt><dd>${re(E.catatan)}</dd>`:""}</dl>
   ${X.length?`<div>${X.map(K=>`<div class="hganti hlaku"><div><b>${re(An(K.K.map(ye=>ye.nama)))}</b><div class="small">${mr[K.h]}, ${Lt(K)}</div></div>${K.K.length>1?Ht("Gabung","am"):""}</div>`).join("")}</div>`:""}
   ${J.length?`<div class="hcad"><b>Boleh digabung</b>${J.map(K=>`<div><span>${re(An([...K.K,...K.C].map(ye=>ye.nama).sort(Bs)))}<span class="small">${mr[K.h]}, ${Lt(K)}</span></span><button class="btn sun" type="button" data-gabung="${re(K.C.map(ye=>ye.id).join(","))}" data-g="${re(E.id)}">Gabungkan</button></div>`).join("")}</div>`:""}
   <div class="acts"><button class="btn alt" type="button" data-borang="guru" data-id="${re(E.id)}">${E.lengkap?"Edit":"Lengkapkan maklumat"}</button>${E.aktif?`<button class="btn alt" type="button" data-borang="tugas" data-id="${re(E.id)}">Tugaskan kelas</button>${E.lengkap?`<button class="btn alt" type="button" data-borang="surat" data-id="${re(E.id)}">Surat pelantikan</button>`:""}`:""}<button class="${E.aktif?"del":"btn"}" type="button" data-status="${re(E.id)}">${E.aktif?"Nyahaktifkan":"Aktifkan semula"}</button></div></article>`}).join("")}</div>${_.length?"":Wn(S.length?"Tiada guru dalam senarai ini.":'Belum ada guru. Tekan "Tambah guru" untuk bermula.')}`},jadual(){return`<div class="hchip hcara" role="group" aria-label="Paparan jadual">${[["bulan","Bulan"],["minggu","Minggu"]].map(([I,b])=>`<button type="button" data-cara="${I}" data-f="cara${I}" aria-pressed="${N===I}">${b}</button>`).join("")}</div>`+(N==="bulan"?Gi():fo.jadualMinggu())},jadualMinggu(){let m=je(),I=m.filter(b=>!h||(h==="-"?!L(b.guru)?.aktif:b.guru===h));return`<div class="hbar"><div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${S.map(b=>`<option value="${re(b.id)}"${h===b.id?" selected":""}>${re(b.nama)}</option>`).join("")}</select></div><button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  ${I.length?`<div class="hminggu">${dc.map(b=>{let _=I.filter(E=>E.hari.includes(b));return`<div class="hhari${_.length?"":" kos"}"><h3>${mr[b]}</h3>${_.map(E=>{let U=L(E.guru),X=Mi({...E,hari:[b]},m);return`<button type="button" class="hsesi" data-borang="kelas" data-id="${re(E.id)}" aria-label="Edit ${re(E.nama)}, ${mr[b]} ${Lt(E)}, ${re(T(E.guru))}"><span class="small">${Lt(E)}</span><b>${re(E.nama)}</b><span>${re(T(E.guru))}</span>${E.guru&&!U?.aktif||!E.guru?Ht("Perlu guru","me"):""}${X.length?Ht("Bertindih","me"):""}${co({...E,hari:[b]},m).length?Ht("Gabungan","am"):""}</button>`}).join("")||'<p class="small">Tiada kelas</p>'}</div>`}).join("")}</div><p class="small">Tekan kelas untuk mengubah guru, hari atau masa.</p>`:Wn(m.length?"Tiada kelas untuk pilihan ini.":"Belum ada kelas. Tambah kelas, kemudian pilih guru, hari dan masanya.")}`},hadir(){let m=Cr(d),I=zn(m),b=I.filter(E=>!E.status&&L(E.guru)?.aktif).length,_=d>Je();return`<div class="hbar"><div class="htkh"><button class="btn alt" type="button" data-hari="-1" data-f="h-" aria-label="Hari sebelum">\u2039</button><input type="date" id="hhT" data-f="hhT" value="${d}" aria-label="Tarikh"><button class="btn alt" type="button" data-hari="1" data-f="h+" aria-label="Hari selepas">\u203A</button>${d!==Je()?'<button class="btn alt" type="button" data-hari="0">Hari ini</button>':""}</div><button class="btn alt" type="button" data-borang="luar">Tambah sesi luar jadual</button></div>
  <h2 class="hh2">${fc(d)}</h2>${_&&m.length?'<p class="small">Tarikh ini belum tiba. Jika guru sudah maklum tidak dapat hadir, tanda Tidak hadir dan pilih guru ganti awal.</p>':""}
  ${b&&!_?`<div class="acts" style="margin-bottom:14px"><button class="btn sun" type="button" id="hSemua">Tandakan ${b} yang belum ditanda sebagai hadir</button></div>`:""}
  ${I.map(E=>`<article class="hrow"><div class="hinfo"><span class="small">${Lt(E)}</span><b>${re(E.nama)}</b><span>${re(T(E.guru))} ${E.bil>1?Ht("Gabung","am"):""}${E.luar?Ht("Luar jadual"):""}${!E.tanda&&!L(E.guru)?.aktif?Ht("Perlu guru","me"):""}</span></div>
   <div class="hbut"><div class="hchip" role="group" aria-label="Kehadiran ${re(T(E.guru))} untuk ${re(E.nama)}">${Object.entries(bB).map(([U,X])=>`<button type="button" data-tanda="${U}" data-s="${re(E.id)}" data-f="${U+re(E.id)}" aria-pressed="${E.status===U}"${_&&U!=="tidak"&&U!=="batal"?" disabled":""}>${X}</button>`).join("")}</div>
   <div class="hlagi">${E.status==="tidak"?`<div><span class="lbl">Guru ganti</span>${Bo(E,m)}</div>`:""}${E.gabung?`<p class="small">${re(T(E.ajar))}: kelas gabungan dengan ${re(E.gabung)}. Bayaran dikira sekali sahaja.</p>`:E.ajar?`<div class="hjam"><label class="lbl" for="j${re(E.id)}">Jam dibayar</label><input id="j${re(E.id)}" data-jam="${re(E.utama)}" data-f="j${re(E.id)}" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="${Tn(E.jam)}"></div><p class="small">${re(T(E.ajar))}: ${E.kadar?`${Tn(E.jam)} jam \xD7 ${fn(Math.round(E.kadar*100))} = <b>${fn(E.sen)}</b>`:"kadar sejam belum ditetapkan"}</p>`:""}</div></div></article>`).join("")||Wn("Tiada kelas dalam jadual pada hari ini.")}`},bayar(){let{L:m,baki:I}=Es(),b=[],_=new Date;for(let U=0;U<24;U++){let X=new Date(_.getFullYear(),_.getMonth()-U,1);b.push(so(X).slice(0,7))}let E=m.reduce((U,X)=>[U[0]+X.n,U[1]+X.jam,U[2]+X.sen],[0,0,0]);return`<div class="hbar"><div class="hsel"><label class="lbl" for="hbB">Bulan</label><select id="hbB" data-f="hbB">${b.map(U=>`<option value="${U}"${U===g?" selected":""}>${_r(U)}</option>`).join("")}</select></div>${m.length?'<button class="btn alt" type="button" id="hCsv">Muat turun CSV</button>':""}</div>
  ${I?`<p class="card"><b>${I} sesi belum ditanda</b> dalam bulan ini dan tidak dikira. Tanda dahulu di Kehadiran supaya jumlah bayaran lengkap. <button class="hpaut" type="button" id="hBaki">Buka sesi pertama</button></p>`:""}
  ${m.length?`<table class="stack hbayar"><thead><tr><th>Guru</th><th>Sesi</th><th>Kelas ganti</th><th>Jam</th><th>Jumlah</th><th></th></tr></thead><tbody>${m.map(U=>`<tr><td><b>${re(T(U.id))}</b></td><td>${U.n}</td><td>${U.ganti}</td><td>${Tn(U.jam)}</td><td><b>${fn(U.sen)}</b>${U.tiada?'<div class="small">Ada sesi tanpa kadar sejam</div>':""}</td><td><button class="hpaut" type="button" data-butir="${re(U.id)}">Butiran</button></td></tr>`).join("")}</tbody><tfoot><tr><td><b>Jumlah</b></td><td>${E[0]}</td><td>${m.reduce((U,X)=>U+X.ganti,0)}</td><td>${Tn(E[1])}</td><td><b>${fn(E[2])}</b></td><td></td></tr></tfoot></table>`:Wn("Belum ada sesi yang dibayar dalam bulan ini. Tanda kehadiran guru dahulu.")}
  <p class="small">Bayaran = jam mengajar yang dihadiri \xD7 kadar sejam. Guru yang tidak hadir tidak dibayar bagi sesi itu. Bagi kelas ganti, bayaran diberi kepada guru ganti. Kelas gabungan (guru dan masa yang sama) dikira satu sesi, pada kadar yang lebih tinggi. Kadar baharu hanya digunakan untuk sesi yang ditanda selepas kadar diubah.</p>`},prestasi(){let m=Je(),I=ho(Bc(m,-89),m),b=S.filter(E=>E.aktif),_=(E,U)=>U?Math.round(E/U*100)+"%":"\u2013";return`<div class="hbar"><h2 class="hh2">Bintang daripada pelajar</h2>${b.length?'<button class="btn" type="button" data-borang="bintang">Minta bintang pelajar</button>':""}</div>
  <p class="small">Pilih guru, kemudian hulurkan telefon kepada pelajar. Pelajar hanya nampak skrin bintang, dan namanya tidak disimpan.</p>
  ${b.length?`<div class="hgrid">${b.map(E=>{let U=I.filter(Ce=>Ce.guru===E.id),X=U.filter(Ce=>Ce.status==="hadir").length,_e=U.filter(Ce=>Ce.status==="lewat").length,J=U.filter(Ce=>Ce.status==="tidak").length,K=I.filter(Ce=>Ce.ajar===E.id),ye=SB(E.id);return`<article class="hkad"><h3>${re(E.nama)}</h3>${ye.jum?`<div class="hbtg"><b>${ye.purata.toFixed(1)}</b><div>${Ec(ye.purata)}<span class="small">${ye.jum} pelajar menilai</span></div></div>
   <div class="hbar5">${[5,4,3,2,1].map(Ce=>`<span>${Ce} \u2605</span><i><u style="width:${ye.n[Ce-1]/ye.jum*100}%"></u></i><span>${ye.n[Ce-1]}</span>`).join("")}</div>`:'<p class="small">Belum ada bintang.</p>'}
   <dl class="hn"><dt>Kehadiran</dt><dd>${_(X+_e,X+_e+J)}</dd><dt>Tepat masa</dt><dd>${_(X,X+_e)}</dd><dt>Jam mengajar</dt><dd>${Tn(K.reduce((Ce,Me)=>Ce+Me.kira,0))}</dd><dt>Kelas ganti diambil</dt><dd>${K.filter(Ce=>Ce.guru!==E.id&&!Ce.gabung).length}</dd></dl>
   <div class="acts"><button class="btn alt" type="button" data-borang="bintang" data-id="${re(E.id)}">Minta bintang</button>${ye.jum?`<button class="hpaut" type="button" data-borang="rekodB" data-id="${re(E.id)}">Lihat rekod</button>`:""}</div></article>`}).join("")}</div><p class="small">Bintang dikira daripada semua rekod. Kehadiran dan jam mengajar ialah untuk 90 hari lepas. Kelas batal tidak menjejaskan peratus kehadiran.</p>`:Wn("Belum ada guru aktif.")}`},tetapan(){let{P:m,T:I}=Y(),b=(E,U)=>`<dt>${E}</dt><dd>${U?re(U).replace(/\n/g,"<br>"):'<span class="small">Belum diisi</span>'}</dd>`,_=(E,U,X,_e)=>`<article class="hkad"><h3>${E}</h3><p class="small">${U}</p>${_e}<div class="acts"><button class="btn alt" type="button" data-borang="${X}">Ubah</button></div></article>`;return`<h2 class="hh2">Tetapan</h2><div class="hgrid">${_("Maklumat pusat","Dipaparkan di atas app dan pada kepala surat.","pusat",`<dl>${b("Nama",m.nama)+b("Alamat",m.alamat)+b("Telefon",m.tel)+b("E-mel",m.emel)+b("Laman web",m.web)+b("No. daftar",m.daftar)}</dl>`)}
  ${_("Surat pelantikan","Penandatangan dan butiran asas bagi setiap surat.","penanda",`<dl>${b("Ditandatangani oleh",I.nama)+b("Jawatan",I.jawatan)+b("Jawatan tutor",I.jawatanT)+b("Rujukan",it(I))}</dl>`)}
  ${_("Terma pelantikan","Dimasukkan dalam setiap surat baharu.","terma",`<ol class="hterma">${I.terma.map(E=>`<li>${re(E)}</li>`).join("")}</ol>`)}</div>
  <p class="small">Perubahan digunakan untuk surat baharu. Surat yang sudah dimuat turun tidak berubah.</p>`}},it=m=>`${m.awalan}/${Je().slice(0,4)}/${String((m.bil||0)+1).padStart(3,"0")}`,yt=()=>`<div class="hsel"><label class="lbl" for="hjG">Guru</label><select id="hjG" data-f="hjG"><option value="">Semua guru</option><option value="-"${h==="-"?" selected":""}>Kelas perlu guru</option>${S.map(m=>`<option value="${re(m.id)}"${h===m.id?" selected":""}>${re(m.nama)}</option>`).join("")}</select></div>`;function Gi(){let m=x+"-01",I=ds(m),b=so(new Date(I.getFullYear(),I.getMonth()+1,0)),_=Je(),E=new Map;for(let J of ho(m,b))(!h||(h==="-"?!J.status&&!L(J.guru)?.aktif:J.guru===h||J.ganti===h))&&(E.get(J.tarikh)||E.set(J.tarikh,[]).get(J.tarikh)).push(J);for(let[J,K]of E)E.set(J,zn(K));z.slice(0,7)!==x&&(z=_.slice(0,7)===x?_:m);let U=[];for(let J=0;J<(I.getDay()+6)%7;J++)U.push("<i></i>");for(let J=m;J<=b;J=Bc(J,1)){let K=E.get(J)||[];U.push(`<button type="button" data-tkh="${J}" data-f="t${J}" class="${J===_?"kini ":""}${K.length?"ada":""}" aria-pressed="${J===z}" aria-label="${fc(J)}, ${K.length?K.length+" kelas":"tiada kelas"}"><b>${+J.slice(8)}</b>${K.length?`<em>${K.length}</em>${K.slice(0,3).map(ye=>`<span class="${ye.status==="batal"?"btl":""}">${SC(ye.mula).split(" ")[0]} ${re(ye.nama)}</span>`).join("")}${K.length>3?`<span class="lg">+${K.length-3} lagi</span>`:""}`:""}</button>`)}let X=E.get(z)||[],_e=[...E.values()].reduce((J,K)=>J+K.filter(ye=>ye.status!=="batal").length,0);return`<div class="hbar">${yt()}<button class="btn" type="button" data-borang="kelas">Tambah kelas</button></div>
  <div class="hblnh"><button class="btn alt" type="button" data-bln="-1" data-f="b-" aria-label="Bulan sebelum">\u2039</button><h2 class="hh2" aria-live="polite">${_r(x)}</h2><button class="btn alt" type="button" data-bln="1" data-f="b+" aria-label="Bulan selepas">\u203A</button>${x!==_.slice(0,7)?'<button class="hpaut" type="button" data-bln="0" data-f="b0">Bulan ini</button>':""}<span class="small">${_e} kelas dalam bulan ini</span></div>
  <div class="hkal"><div class="hkalh" aria-hidden="true">${dc.map(J=>`<span>${mr[J].slice(0,3)}</span>`).join("")}</div><div class="hkalg">${U.join("")}</div></div>
  <section class="hharian"><div class="hkh"><h3>${fc(z)}</h3>${X.length?'<button class="btn alt" type="button" data-kehadiran>Buka di Kehadiran</button>':""}</div>
  ${X.length?X.map(J=>`<div class="hganti hlaku"><div><b>${re(J.nama)}</b><div class="small">${Lt(J)}</div><div>${re(T(J.guru))}${J.ganti?` <span class="small">diganti oleh ${re(T(J.ganti))}</span>`:""}</div></div><div>${J.status?Ht(bB[J.status],J.status==="hadir"?"ok":J.status==="lewat"?"am":"me"):J.bil>1?Ht("Gabung","am"):""}</div></div>`).join(""):'<p class="small">Tiada kelas pada tarikh ini.</p>'}</section>
  <p class="small">Untuk mengubah hari, masa atau guru sesuatu kelas, buka paparan Minggu. Perubahan itu digunakan pada setiap minggu.</p>`}let SB=m=>{let I=[0,0,0,0,0];for(let _ of n.hrPrestasi.values())_.guru===m&&_.n?.forEach((E,U)=>I[U]+=E);let b=I.reduce((_,E)=>_+E,0);return{n:I,jum:b,purata:b?I.reduce((_,E,U)=>_+E*(U+1),0)/b:0}},Ec=m=>`<span class="hstar" role="img" aria-label="${m.toFixed(1)} daripada 5 bintang" style="--p:${m*20}%">\u2605\u2605\u2605\u2605\u2605</span>`,Er=null;function Cs(m){Er={id:TB(),guru:m,tarikh:Je(),n:[0,0,0,0,0],pilih:0,terima:!1},go();let I=Fe("hrBtg");I.open||I.showModal()}let po=(m,I)=>{let b={guru:m.guru,tarikh:m.tarikh,n:[...m.n]};v([_=>_.set(oe("hrPrestasi",m.id),b)],I)};function go(){let m=Er;Fe("hrBtg").innerHTML=`<div class="bisi">${m.terima?'<div class="bbesar" aria-hidden="true">\u2605</div><h2 id="hrBtgH">Terima kasih!</h2><p>Hulurkan telefon kepada pelajar seterusnya.</p><button class="btn sun" type="button" data-b="lagi">Pelajar seterusnya</button>':`<h2 id="hrBtgH">Adakah anda suka belajar dengan ${re(T(m.guru))}?</h2><div class="bpilih" role="group" aria-label="Pilih bintang">${PT.map((I,b)=>`<button type="button" data-b="${b+1}" class="${b<m.pilih?"on":""}" aria-pressed="${m.pilih===b+1}" aria-label="${b+1} bintang, ${I}">\u2605</button>`).join("")}</div><p class="bnama" role="status">${m.pilih?PT[m.pilih-1]:"Tekan bintang"}</p><button class="btn sun" type="button" data-b="hantar"${m.pilih?"":" disabled"}>Hantar</button>`}</div>
  <div class="bkaki"><span>${m.n.reduce((I,b)=>I+b,0)} pelajar sudah menilai</span><button type="button" data-b="keluar">Tekan lama untuk keluar</button></div>`}{let m=Fe("hrBtg"),I=0,b=()=>{clearTimeout(I),I=0},_=()=>{I||(I=setTimeout(()=>{I=0;let E=Er,U=E.n.reduce((X,_e)=>X+_e,0);Er=null,m.close(),U&&po(E,`${U} penilaian pelajar disimpan.`),vn()},1500))};m.addEventListener("click",E=>{let U=E.target.closest("[data-b]")?.dataset.b,X=Er;if(!(!X||!U||U==="keluar")){if(U==="lagi")X.terima=!1,X.pilih=0;else if(U==="hantar"){if(!X.pilih||X.terima)return;X.n[X.pilih-1]++,X.terima=!0,po(X)}else X.pilih=+U;go(),m.querySelector(X.terima?"[data-b=lagi]":`[data-b="${X.pilih||1}"]`)?.focus()}}),m.addEventListener("pointerdown",E=>{E.target.closest("[data-b=keluar]")&&_()});for(let E of["pointerup","pointercancel","pointerleave","keyup"])m.addEventListener(E,b);m.addEventListener("keydown",E=>{(E.key==="Enter"||E.key===" ")&&E.target.closest("[data-b=keluar]")&&_()}),m.addEventListener("contextmenu",E=>E.preventDefault()),m.addEventListener("cancel",E=>E.preventDefault()),m.addEventListener("close",()=>{Er&&m.showModal()})}let _r=m=>NC[+m.slice(5)-1]+" "+m.slice(0,4);function Es(m=g){let I=Je(),b=m+"-01",_=ds(b),E=so(new Date(_.getFullYear(),_.getMonth()+1,0)),U=ho(b,E<I?E:I),X=new Map;for(let J of U)if(J.ajar){let K=X.get(J.ajar)||X.set(J.ajar,{id:J.ajar,n:0,jam:0,sen:0,ganti:0,tiada:0,S:[]}).get(J.ajar);if(K.S.push(J),J.gabung)continue;K.n++,K.jam+=J.kira,K.sen+=J.sen,J.ajar!==J.guru&&K.ganti++,J.kadar||K.tiada++}let _e=zn(U.filter(J=>!J.status&&J.tarikh<I));return{L:[...X.values()].sort((J,K)=>Bs(T(J.id),T(K.id))),baki:_e.length,pertama:_e[0]?.tarikh}}let vn=()=>{clearTimeout(p),p=setTimeout(At,30)};function At(){if(!document.documentElement.hasAttribute("data-masuk"))return;S=O();let m=Object.values(s).find(_=>_.ralat),I=Object.values(s).some(_=>!_.ok);Fe("hrStat").textContent=m?"Data guru tidak dapat dibaca ("+m.ralat+"). Buka semula app.":I?navigator.onLine?"Memuatkan data guru\u2026":"Tiada internet. Data yang dipaparkan mungkin belum lengkap.":"",Fe("hrPusat").textContent=Y().P.nama,Fe("hrGear").setAttribute("aria-current",c==="tetapan"?"page":"false"),Fe("hrTab").innerHTML=NT.filter(([_])=>_!=="tetapan").map(([_,E])=>`<button type="button" data-papar="${_}" data-f="p${_}" ${c===_?'aria-current="page"':""}>${E}</button>`).join("");{let _=document.querySelector("#hrTab [aria-current]"),E=Fe("hrTab");_&&E.scrollWidth>E.clientWidth&&(E.scrollLeft=_.offsetLeft-(E.clientWidth-_.offsetWidth)/2)}let b=document.activeElement?.dataset?.f;Fe("hrIsi").innerHTML=fo[c](),b&&[...document.querySelectorAll("#guru [data-f]")].find(_=>_.dataset.f===b)?.focus({preventScroll:!0})}let De=(m,I,b,_="")=>`<div class="${_}"><label class="lbl" for="${m}">${I}</label>${b}</div>`,_s=m=>`<fieldset class="full hhr"><legend class="lbl">Hari</legend>${dc.map(I=>`<label><input type="checkbox" name="hari" value="${I}"${m.includes(I)?" checked":""}><span>${mr[I]}</span></label>`).join("")}</fieldset>`;function Ft(m,I,b,_=""){w=b,Fe("hrDlg").innerHTML=`<form method="dialog" id="hrForm"><h2 id="hrDlgH">${m}</h2><div class="grid2">${I}</div><p class="herr" id="hrErr" role="alert"></p><div class="acts">${b?'<button class="btn" type="submit">Simpan</button>':""}<button class="btn alt" type="button" data-tutup>${b?"Batal":"Tutup"}</button>${_}</div></form>`,Fe("hrDlg").open||Fe("hrDlg").showModal()}let ge=m=>Fe(m).value.trim(),mn=(m,I,b=2)=>`<textarea id="${m}" rows="${b}" maxlength="3000">${re(I)}</textarea>`,vt=(m,I,b="")=>`<input id="${m}" maxlength="120" value="${re(I)}" ${b}>`,ys=(m,I)=>v([b=>b.set(oe("hrTetapan","surat"),{...n.hrTetapan.get("surat"),...m})],I),mo={guru(m){let I=L(m)||{aktif:!0},b=m&&I.lengkap&&!I.akses&&![...n.hrKelas.values(),...n.hrSesi.values(),...n.hrPrestasi.values()].some(_=>_.guru===m||_.ganti===m);Ft(m?"Maklumat guru":"Tambah guru",De("fN","Nama guru",`<input id="fN" required maxlength="60" value="${re(I.nama)}">`,"full")+De("fT","Telefon",`<input id="fT" type="tel" maxlength="20" value="${re(I.tel)}" placeholder="Contoh: 0123456789">`)+De("fS","Subjek diajar",`<input id="fS" maxlength="120" value="${re(I.subjek)}" placeholder="Contoh: Bacaan BM, Mengaji">`)+De("fM","Tarikh mula bekerja",`<input id="fM" type="date" value="${re(I.mula)}">`,"full")+[["fK","Kadar sejam sekolah rendah (RM)",I.kadar,25],["fKM","Kadar sejam sekolah menengah (RM)",I.kadarM,35]].map(([_,E,U,X])=>De(_,E,`<input id="${_}" type="number" inputmode="decimal" min="0" max="9999" step="0.01" value="${U||""}" placeholder="Contoh: ${X}">`)).join("")+'<p class="small full" style="margin:0">Jika satu kadar sahaja diisi, ia digunakan untuk kedua-duanya.</p>'+De("fE","E-mel Google (pilihan)",`<input id="fE" type="email" autocapitalize="none" value="${re(I.emel)}"${I.akses?" readonly":""} placeholder="nama@gmail.com">`,"full")+(I.akses?'<p class="small full" style="margin:0">Guru ini boleh log masuk app Rekod Bacaan dengan e-mel ini semasa berstatus aktif.</p>':'<label class="full hcek"><input type="checkbox" id="fA"><span>Benarkan guru ini log masuk app Rekod Bacaan untuk merekod bacaan muridnya</span></label>')+De("fC","Catatan (pilihan)",`<textarea id="fC" rows="2" maxlength="500">${re(I.catatan)}</textarea>`,"full"),()=>{let _=ge("fN"),E=ge("fE").toLowerCase(),U=!!Fe("fA")?.checked;if(!_)return"Isi nama guru.";if(E&&!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(E))return"E-mel tidak lengkap.";if(U&&!E)return"Isi e-mel Google untuk membenarkan log masuk.";if(E&&S.some(K=>K.id!==m&&K.emel===E))return"E-mel ini sudah digunakan oleh guru lain.";if(U&&E===e)return"Ini akaun utama. Ia sudah ada akses.";let X={};for(let K of["ic","alamat","namaPenuh","rujukan"])I[K]&&(X[K]=I[K]);let _e={...X,nama:_,tel:ge("fT"),kadar:Math.round((+ge("fK")||0)*100)/100,kadarM:Math.round((+ge("fKM")||0)*100)/100,subjek:ge("fS"),mula:ge("fM"),emel:E,catatan:ge("fC"),aktif:I.aktif},J=[K=>K.set(oe("hrGuru",m||TB()),_e)];(U||I.akses&&_!==I.nama)&&J.push(K=>K.set(Li(r,"guru",E),{nama:_,aktif:I.aktif})),v(J,`Maklumat ${_} disimpan.`+(U?` Hantar pautan app Rekod Bacaan, dan minta log masuk dengan ${E}.`:"")),m||(l="aktif")},b?`<button class="del" type="button" data-padam="hrGuru" data-id="${re(m)}">Padam guru</button>`:"")},pusat(){let{P:m}=Y();Ft("Maklumat pusat",De("fN","Nama pusat",vt("fN",m.nama,"required"),"full")+De("fA","Alamat",mn("fA",m.alamat,3),"full")+De("fT","Telefon",vt("fT",m.tel,'type="tel"'))+De("fE","E-mel (pilihan)",vt("fE",m.emel,'type="email"'))+De("fW","Laman web (pilihan)",vt("fW",m.web))+De("fD","No. pendaftaran (pilihan)",vt("fD",m.daftar)),()=>{if(!ge("fN"))return"Isi nama pusat.";v([I=>I.set(oe("hrTetapan","pusat"),{nama:ge("fN"),alamat:ge("fA"),tel:ge("fT"),emel:ge("fE"),web:ge("fW"),daftar:ge("fD")})],"Maklumat pusat disimpan.")})},penanda(){let{T:m}=Y();Ft("Surat pelantikan",De("fN","Nama penandatangan",vt("fN",m.nama),"full")+De("fJ","Jawatan penandatangan",vt("fJ",m.jawatan,"required"))+De("fT","Jawatan tutor",vt("fT",m.jawatanT,"required"))+De("fR","Awalan rujukan",vt("fR",m.awalan,"required"),"full")+'<p class="small full" style="margin:0">Tahun dan nombor surat ditambah sendiri selepas awalan.</p>',()=>{if(!ge("fJ")||!ge("fT")||!ge("fR"))return"Lengkapkan jawatan dan awalan rujukan.";ys({nama:ge("fN"),jawatan:ge("fJ"),jawatanT:ge("fT"),awalan:ge("fR").replace(/\/+$/,"")},"Tetapan surat disimpan.")})},terma(){let{T:m}=Y();Ft("Terma pelantikan",De("fX","Satu baris untuk satu terma",mn("fX",m.terma.join(`
`),12),"full")+'<p class="small full" style="margin:0">Kosongkan semua untuk kembali kepada terma asal.</p>',()=>ys({terma:ge("fX").split(`
`).map(I=>I.trim()).filter(Boolean)},"Terma disimpan."))},surat(m){let I=L(m),{P:b,T:_}=Y(),E=gs(m,je()),U=[!b.alamat&&"alamat pusat",!b.tel&&"telefon pusat",!_.nama&&"nama penandatangan"].filter(Boolean);OT().catch(()=>{}),Ft("Surat pelantikan: "+re(I.nama),De("uN","Nama penuh tutor",vt("uN",I.namaPenuh||I.nama,"required"),"full")+De("uI","No. kad pengenalan (pilihan)",vt("uI",I.ic,'inputmode="numeric"'))+De("uJ","Jawatan",vt("uJ",_.jawatanT,"required"))+De("uA","Alamat tutor (pilihan)",mn("uA",I.alamat),"full")+De("uM","Mula bertugas",`<input id="uM" type="date" required value="${re(I.mula||Je())}">`)+De("uH","Tamat (pilihan)",'<input id="uH" type="date">')+De("uT","Tarikh surat",`<input id="uT" type="date" required value="${Je()}">`)+De("uR","No. rujukan",vt("uR",I.rujukan||it(_),"required"))+(E.length?`<label class="full hcek"><input type="checkbox" id="uK" checked><span>Sertakan jadual kelas (${E.length} sesi seminggu)</span></label>`:"")+(U.length?`<p class="card full" style="margin:0">Belum diisi: ${U.join(", ")}. <button class="hpaut" type="button" data-papar="tetapan">Buka Tetapan</button></p>`:""),()=>{let X=pn(I);if(!X)return"Kadar sejam guru ini belum diisi. Isi dahulu di Edit.";let _e=ge("uM"),J=ge("uH");if(!ge("uN")||!ge("uJ")||!ge("uR")||!_e||!ge("uT"))return"Lengkapkan nama, jawatan, tarikh dan rujukan.";if(J&&J<_e)return"Tarikh tamat mesti selepas tarikh mula.";let K=Ce=>fn(Math.round(Ce*100))+" sejam",ye={pusat:b.nama,alamatP:b.alamat.replace(/[\s,]*\n\s*/g,", "),telP:b.tel,emelP:b.emel,webP:b.web,daftar:b.daftar,tt:_.nama,ttJ:_.jawatan,terma:_.terma,ruj:ge("uR"),tarikh:ge("uT"),nama:ge("uN"),ic:ge("uI"),alamat:ge("uA"),jawatan:ge("uJ"),mula:_e,tamat:J,subjek:I.subjek,kadar:I.kadar&&I.kadarM&&I.kadar!==I.kadarM?[["Kadar sekolah rendah",K(I.kadar)],["Kadar sekolah menengah",K(I.kadarM)]]:[["Kadar bayaran",K(X)]],kelas:Fe("uK")?.checked?E.map(Ce=>[mr[Ce.h],Lt(Ce),An(Ce.K.map(Me=>Me.nama))]):[]};v([Ce=>Ce.update(oe("hrGuru",m),{namaPenuh:ye.nama,ic:ye.ic,alamat:ye.alamat,rujukan:ye.ruj}),...I.rujukan?[]:[Ce=>Ce.set(oe("hrTetapan","surat"),{...n.hrTetapan.get("surat"),bil:(_.bil||0)+1})]],"Menyediakan surat\u2026"),OT().then(Ce=>Eo(`Surat pelantikan ${ye.nama.replace(/[^\p{L}\p{N} ]/gu,"")}.pdf`,DP(Ce,ye),"application/pdf")).catch(()=>A("Surat tidak dapat dibuat. Semak internet, kemudian cuba lagi."))}),Fe("hrForm").querySelector("[type=submit]").textContent="Muat turun PDF"},tugas(m){let I=L(m),b=je();if(!b.length){mo.kelas("",m);return}Ft("Tugaskan kelas kepada "+re(I.nama),`<p class="small full" style="margin:0">Kelas pada hari dan masa yang sama menjadi kelas gabung, dan dibayar sekali.</p><fieldset class="full hsenk"><legend class="lbl">Pilih kelas</legend>${b.map(_=>`<label class="hcek"><input type="checkbox" name="kls" value="${re(_.id)}"${_.guru===m?" checked":""}><span><b>${re(_.nama)}</b><br><span class="small">${dc.filter(E=>_.hari.includes(E)).map(E=>mr[E]).join(", ")}, ${Lt(_)}${_.guru===m?"":" \xB7 kini: "+re(T(_.guru))}</span></span></label>`).join("")}</fieldset><div class="full"><button class="hpaut" type="button" data-borang="kelas" data-g="${re(m)}">Tambah kelas baharu untuk guru ini</button></div>`,()=>{let _=new Set([...document.querySelectorAll("#hrForm [name=kls]:checked")].map(X=>X.value)),E=b.filter(X=>_.has(X.id)!==(X.guru===m)),U=b.map(X=>({...X,guru:_.has(X.id)?m:X.guru===m?"":X.guru}));for(let X of U)if(X.guru===m){let _e=Mi(X,U)[0];if(_e)return`Masa bertindih: ${X.nama} dan ${_e.nama}.`}E.length&&v(E.map(X=>_e=>_e.update(oe("hrKelas",X.id),{guru:_.has(X.id)?m:""})),`Tugasan kelas ${I.nama} dikemas kini.`)})},kelas(m,I=""){let b=je().find(_=>_.id===m)||{hari:[],guru:I||(h==="-"?"":h),mula:"20:00",tamat:"21:00",sejak:Je()};Ft(m?"Edit kelas":"Tambah kelas",De("fN","Nama kelas",`<input id="fN" required maxlength="60" value="${re(b.nama)}" placeholder="Contoh: Phonics A">`,"full")+De("fG","Guru",`<select id="fG">${Vi(b.guru,"Belum ditugaskan")}</select>`,"full")+fs(Cc(b))+_s(b.hari)+De("fM","Masa mula",`<input id="fM" type="time" required value="${b.mula}">`)+De("fT","Masa tamat",`<input id="fT" type="time" required value="${b.tamat}">`)+De("fS","Kelas bermula pada",`<input id="fS" type="date" required value="${re(b.sejak)}">`)+(m?'<p class="small full" style="margin:0">Kehadiran yang sudah ditanda tidak berubah. Sesi lama yang belum ditanda akan mengikut jadual baharu.</p>':'<p class="small full" style="margin:0">Jika masa berbeza mengikut hari, tambah satu kelas bagi setiap masa.</p>'),()=>{let _={nama:ge("fN"),guru:ge("fG"),tahap:ge("fP"),hari:[...document.querySelectorAll("#hrForm [name=hari]:checked")].map(X=>+X.value),mula:ge("fM"),tamat:ge("fT"),sejak:ge("fS")};if(!_.nama)return"Isi nama kelas.";if(!_.hari.length)return"Pilih sekurang-kurangnya satu hari.";if(Kn(_.tamat)<=Kn(_.mula))return"Masa tamat mesti selepas masa mula.";let E=Mi({..._,id:m},je())[0];if(E)return`${T(_.guru)} sudah ada kelas ${E.nama} pada masa ini (${Lt(E)}). Untuk kelas gabungan, samakan masa mula dan tamat.`;let U=co({..._,id:m},je());v([X=>X.set(oe("hrKelas",m||TB()),_)],`Kelas ${_.nama} disimpan.`+(U.length?` Kelas gabungan dengan ${U.map(X=>X.nama).join(", ")}, bayaran dikira sekali.`:"")),h="",o("jadual")},m?`<button class="del" type="button" data-padam="hrKelas" data-id="${re(m)}">Padam kelas</button>`:"")},luar(){Ft("Sesi luar jadual",'<p class="small full" style="margin:0">Untuk kelas tambahan, atau kelas yang diganti pada hari lain.</p>'+De("fN","Nama kelas",'<input id="fN" required maxlength="60" placeholder="Contoh: Phonics A (ganti)">',"full")+De("fG","Guru yang mengajar",`<select id="fG" required>${Vi("","Pilih guru")}</select>`,"full")+fs("rendah")+De("fD","Tarikh",`<input id="fD" type="date" required max="${Je()}" value="${d>Je()?Je():d}">`,"full")+De("fM","Masa mula",'<input id="fM" type="time" required value="20:00">')+De("fT","Masa tamat",'<input id="fT" type="time" required value="21:00">'),()=>{let m=ge("fD"),I=ge("fM"),b=ge("fT"),_=ge("fG");if(!ge("fN")||!_||!m)return"Lengkapkan semua maklumat.";if(m>Je())return"Pilih hari ini atau tarikh yang sudah lepas.";if(Kn(b)<=Kn(I))return"Masa tamat mesti selepas masa mula.";fe(m);let E={id:m+"_x"+TB(),tarikh:m,kelas:"",nama:ge("fN"),guru:_,tahap:ge("fP"),mula:I,tamat:b,luar:!0,ganti:"",jam:RC(I,b)};v([ms(E,{status:"hadir"})],"Sesi ditambah dan ditanda hadir."),d=m})},bintang(m){Ft("Minta bintang pelajar",'<p class="small full" style="margin:0">Selepas tekan "Mula", hulurkan telefon kepada pelajar seorang demi seorang. Untuk keluar, tekan lama butang di bawah skrin.</p>'+De("fG","Guru yang dinilai",`<select id="fG" required>${Vi(m,"Pilih guru")}</select>`,"full"),()=>{let I=ge("fG");if(!I)return"Pilih guru.";A(""),setTimeout(()=>Cs(I))}),Fe("hrForm").querySelector("[type=submit]").textContent="Mula"},rekodB(m){Ft("Rekod bintang: "+re(T(m)),`<div class="full">${[...n.hrPrestasi].filter(([,I])=>I.guru===m).sort((I,b)=>Bs(b[1].tarikh,I[1].tarikh)).map(([I,b])=>{let _=b.n.reduce((E,U)=>E+U,0);return`<div class="hganti"><div><b>${fc(b.tarikh)}</b><div class="small">${_} pelajar \xB7 purata ${(b.n.reduce((E,U,X)=>E+U*(X+1),0)/_).toFixed(1)}</div></div><div class="hka"><button class="del" type="button" data-padam="hrPrestasi" data-id="${re(I)}">Padam</button></div></div>`}).join("")}</div>`,null)}};Fe("hrDlg").addEventListener("submit",m=>{m.preventDefault();let I=w?.();if(I){Fe("hrErr").textContent=I;return}Fe("hrDlg").close(),vn()});let yr=m=>Cr(m.slice(0,10)).find(I=>I.id===m),Co=m=>m.split(",").map(yr).filter(Boolean),at=(m,I)=>m.dataset.sure?!0:(m.dataset.sure=1,m.textContent=I,!1);async function Eo(m,I,b){let _=document.createElement("a");_.href=URL.createObjectURL(new Blob([I],{type:b})),_.download=m,document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),6e4),A(m+" dimuat turun.")}function ws(){let m=_=>{let E=String(_??"");return/^[=+\-@\t\r]/.test(E)&&(E="'"+E),'"'+E.replace(/"/g,'""')+'"'},{L:I}=Es(),b=[["Guru","Tarikh","Kelas","Kadar bayaran","Masa","Kelas ganti","Jam","Kadar sejam (RM)","Jumlah (RM)","Catatan"]];for(let _ of I){for(let E of _.S)b.push([T(_.id),E.tarikh,E.nama,oo[E.tahap],E.mula+" - "+E.tamat,E.ajar!==E.guru?"Ya, ganti "+T(E.guru):"",Tn(E.kira),E.kadar.toFixed(2),(E.sen/100).toFixed(2),E.gabung?"Gabungan dengan "+E.gabung:""]);b.push([T(_.id),"JUMLAH","","","","",Tn(_.jam),"",(_.sen/100).toFixed(2),""])}Eo(`bayaran-guru-${g}.csv`,"\uFEFF"+b.map(_=>_.map(m).join(",")).join(`\r
`),"text/csv;charset=utf-8")}Fe("guru").addEventListener("click",m=>{let I=m.target.closest("button");if(!I||I.type==="submit")return;let b=I.dataset;if("tutup"in b){Fe("hrDlg").close();return}if(b.borang){mo[b.borang](b.id||"",b.g);return}if(b.papar){Fe("hrDlg").open&&Fe("hrDlg").close(),A(""),b.papar==="hadir"&&(d=Je()),o(b.papar);return}if(b.cara){N=b.cara,At();return}if(b.tkh){z=b.tkh,At();return}if("kehadiran"in b){d=z,fe(d),A(""),o("hadir");return}if(b.bln){let _=ds(x+"-01");_.setMonth(_.getMonth()+ +b.bln),x=b.bln==="0"?Je().slice(0,7):so(_).slice(0,7),fe(x+"-01"),At();return}if(b.tapis){l=b.tapis,At();return}if(b.hari){d=b.hari==="0"?Je():Bc(d,+b.hari),fe(d),A(""),At();return}if(b.status){let _=L(b.status);if(_.aktif&&!at(I,_.akses?"Pasti? Akses app bacaan juga dihentikan":"Pasti nyahaktifkan?"))return;let E=[],U=!_.aktif;_.lengkap&&E.push(_e=>_e.update(oe("hrGuru",_.id),{aktif:U})),_.akses&&E.push(_e=>_e.set(Li(r,"guru",_.emel),{nama:_.nama,aktif:U}));let X=je().filter(_e=>_e.guru===_.id).length;v(E,U?`${_.nama} kini aktif.`:`${_.nama} kini tidak aktif.`+(X?` ${X} kelasnya perlu ditugaskan kepada guru lain.`:""));return}if(b.padam){if(!at(I,"Pasti padam?"))return;v([_=>_.delete(oe(b.padam,b.id))],"Rekod dipadam."),Fe("hrDlg").open&&Fe("hrDlg").close();return}if(b.gabung){let _=b.gabung.split(","),E=_.map(U=>n.hrKelas.get(U)).filter(Boolean);if(E.length!==_.length)return;v(_.map(U=>X=>X.update(oe("hrKelas",U),{guru:b.g})),`Digabungkan untuk ${T(b.g)}: ${E.map(U=>U.nama).join(", ")}. Bayaran dikira sekali.`);return}if(b.tanda){let _=Co(b.s),E=_[0],U=An(_.map(_e=>_e.nama));if(!E)return;let X=E.tanda&&E.status===b.tanda;if(X&&E.luar){if(!at(I,"Padam sesi ini?"))return;v([_e=>_e.delete(oe("hrSesi",E.id))],"Sesi luar jadual dipadam.");return}if(!E.guru&&(b.tanda==="hadir"||b.tanda==="lewat")){A("Kelas ini belum ada guru. Tugaskan guru dahulu.");return}v(_.map(_e=>ms(_e,{status:X?"":b.tanda})),X?`Tanda untuk ${U} dibuang.`:`${U}: ${bB[b.tanda]}.`);return}if(I.id==="hSemua"){let _=Cr(d).filter(E=>!E.status&&L(E.guru)?.aktif);_.length&&v(_.map(E=>ms(E,{status:"hadir"})),`${zn(_).length} sesi ditanda hadir.`);return}if(I.id==="hBaki"){let _=Es(c==="utama"?Je().slice(0,7):g).pertama;_&&(d=_,o("hadir"));return}if(I.id==="hCsv"){ws();return}if(b.butir){let _=Es().L.find(E=>E.id===b.butir);_&&Ft(`${re(T(_.id))}, ${_r(g)}`,`<div class="full">${_.S.map(E=>`<div class="hganti"><div><b>${re(E.nama)}</b><div class="small">${fc(E.tarikh)}, ${Lt(E)}${E.ajar!==E.guru?" \xB7 ganti "+re(T(E.guru)):""}</div></div><div class="hka">${E.gabung?'<div class="small">Gabungan,<br>dikira sekali</div>':`<b>${fn(E.sen)}</b><div class="small">${Tn(E.jam)} jam \xD7 ${fn(Math.round(E.kadar*100))}</div>`}</div></div>`).join("")}<div class="hganti"><b>Jumlah (${Tn(_.jam)} jam)</b><b>${fn(_.sen)}</b></div></div>`,null)}}),Fe("guru").addEventListener("change",m=>{let I=m.target,b=I.dataset;if(I.id==="hjG")h=I.value,At();else if(I.id==="hbB")g=I.value,fe(g+"-01"),At();else if(I.id==="hhT")I.value&&(d=I.value,fe(d),A(""),At());else if(b.ganti){let _=Co(b.ganti),E=An(_.map(U=>U.nama));_.length&&v(_.map(U=>ms(U,{ganti:I.value})),I.value?`${T(I.value)} menggantikan ${E} pada ${PC(_[0].tarikh)}.`:`Guru ganti untuk ${E} dibuang.`)}else if(b.jam){let _=yr(b.jam),E=parseFloat(I.value);if(!_||!(E>=0&&E<=24)){A("Jam mesti antara 0 hingga 24."),At();return}v([ms(_,{jam:Math.round(E*100)/100})],`Jam dibayar untuk ${_.nama} disimpan.`)}});let Is=()=>{R(),At()};return addEventListener("hashchange",()=>{let m=a();m!==c&&(c=m,A(""),Fe("hrDlg").close(),At(),scrollTo(0,0))}),document.addEventListener("visibilitychange",()=>{document.hidden||vn()}),addEventListener("online",vn),addEventListener("offline",vn),{tengok:Is,lukis:vn,pend:()=>Object.values(s).some(m=>m.pend),henti(){Object.values(i).forEach(m=>m());for(let m in i)delete i[m]}}}var TP={apiKey:"AIzaSyAduAsmUYu_K8rBHnZLnZQ8ZvRXApwTfdU",authDomain:"rekod-ptsg.firebaseapp.com",projectId:"rekod-ptsg",storageBucket:"rekod-ptsg.firebasestorage.app",messagingSenderId:"905470858033",appId:"1:905470858033:web:c2e3ba4335b03154469610"},MT=Bd(TP,"pengurusan-guru"),OC=Jd(MT),gc=EC(MT,{localCache:bT({tabManager:AT()})}),zt=r=>document.getElementById(r),VT=document.documentElement,kC="pengurusanGuru_akaun",vB={get(){try{return localStorage.getItem(kC)}catch{return null}},set(r){try{r?localStorage.setItem(kC,r):localStorage.removeItem(kC)}catch{}}},io="",LT=[],mc=null,ao=null;function AB(r,{login:e=!1,out:t=!1,again:n=!1}={}){VT.removeAttribute("data-masuk"),zt("gTxt").textContent=r,zt("gIn").hidden=!e,zt("gOut").hidden=!t,zt("gAgain").hidden=!n}var bP={"auth/popup-closed-by-user":"Tetingkap log masuk ditutup. Cuba lagi.","auth/cancelled-popup-request":"Cuba lagi.","auth/popup-blocked":'Pelayar menghalang tetingkap log masuk. Benarkan "pop-up", kemudian cuba lagi.',"auth/network-request-failed":"Tiada internet. Sambungkan internet dan cuba lagi.","auth/unauthorized-domain":"Alamat app ini belum dibenarkan dalam Firebase (Authorized domains)."};zt("gIn").onclick=async()=>{zt("gErr").textContent="";try{{let r=new Ls;r.setCustomParameters({prompt:"select_account"}),await Kd(OC,r)}}catch(r){zt("gErr").textContent=bP[r.code]||"Log masuk tidak berjaya. Buka pautan ini dalam Chrome atau Safari, bukan di dalam WhatsApp atau Facebook, kemudian cuba lagi. ("+(r.code||"ralat")+")"}};zt("gAgain").onclick=()=>location.reload();async function AP(){if(ao?.pend()&&!zt("outBtn").dataset.sure){zt("outBtn").dataset.sure=1,zt("hrMsg").textContent='Ada data yang belum dihantar ke internet. Sambungkan internet dahulu, atau tekan "Log keluar" sekali lagi untuk membuang data itu.';return}mc?.(),ao?.henti(),vB.set(null),await jd(OC);try{await yC(gc),await _C(gc)}catch{}location.reload()}zt("gOut").onclick=zt("outBtn").onclick=AP;function vP(){mc?.(),mc=null,ao?.henti(),vB.set(null),AB(io+" tiada akses. App ini hanya untuk akaun utama pusat.",{out:!0,again:!0})}function FT(){mc||(VT.setAttribute("data-masuk",""),zt("akaun").textContent=io,vB.set(io),ao??=xT({db:gc,me:io,akses:()=>LT}),mc=DB(ac(gc,"guru"),r=>{LT=r.docs.map(e=>({emel:e.id,...e.data()})),ao.lukis()},()=>{}),ao.tengok())}Hd(OC,async r=>{if(!r){AB("Log masuk dengan akaun utama pusat.",{login:!0});return}io=(r.email||"").toLowerCase();let e=vB.get()===io;e?FT():AB("Menyemak akses\u2026",{out:!0});try{if((await vT(Li(gc,"sistem","utama"))).metadata.fromCache)throw{code:"unavailable"};FT()}catch(t){t.code==="permission-denied"?vP():e||AB('Internet diperlukan untuk kali pertama. Sambungkan internet, kemudian tekan "Cuba lagi".',{out:!0,again:!0})}});})();
