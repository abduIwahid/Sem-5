#!/usr/bin/env python
# coding: utf-8

# # Lab 12 — OpenCV: Image Smoothing and Template Matching

# ## Activity 1 — OpenCV Image Smoothing

# ### Averaging — cv2.blur()

# In[1]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('dog.jpg')

blur = cv2.blur(img, (3, 3))

# display the images (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.title('Original Image'), plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(blur, cv2.COLOR_BGR2RGB))
plt.title('cv2.blur output'), plt.xticks([]), plt.yticks([])
plt.show()


# ### Median Blur — cv2.medianBlur()

# In[2]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('dog.jpg')

median = cv2.medianBlur(img, 5)

# display the images (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.title('Original Image'), plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(median, cv2.COLOR_BGR2RGB))
plt.title('cv2.medianBlur output'), plt.xticks([]), plt.yticks([])
plt.show()


# ### Gaussian Blur — cv2.GaussianBlur()

# In[3]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('dog.jpg')

# FIX: the manual's printed line is missing the closing parenthesis
gauss = cv2.GaussianBlur(img, (5, 5), cv2.BORDER_DEFAULT)

# display the images (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.title('Original Image'), plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(gauss, cv2.COLOR_BGR2RGB))
plt.title('cv2.GaussianBlur output'), plt.xticks([]), plt.yticks([])
plt.show()


# ### Bilateral Filter — cv2.bilateralFilter()

# In[4]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('dog.jpg')

bilateral = cv2.bilateralFilter(img, 9, 75, 75)

# display the images (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.title('Original Image'), plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(bilateral, cv2.COLOR_BGR2RGB))
plt.title('bilateral Image'), plt.xticks([]), plt.yticks([])
plt.show()


# ### Simple Thresholding

# In[5]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

# path to input image is specified and
# image is loaded with imread command
image = cv2.imread('gl.png')

# to convert the image in grayscale
img = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

threshold = 160
ret, thresh1 = cv2.threshold(img, threshold, 255, cv2.THRESH_BINARY)
ret, thresh2 = cv2.threshold(img, threshold, 255, cv2.THRESH_BINARY_INV)
ret, thresh3 = cv2.threshold(img, threshold, 255, cv2.THRESH_TRUNC)
ret, thresh4 = cv2.threshold(img, threshold, 255, cv2.THRESH_TOZERO)
ret, thresh5 = cv2.threshold(img, threshold, 255, cv2.THRESH_TOZERO_INV)

# the window showing output images
# with the corresponding thresholding
# techniques applied to the input images
# (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
titles = ['Original', 'Binary Threshold', 'Binary Threshold Inverted',
          'Truncated Threshold', 'Zero Threshold', 'Zero Inverted']
images = [img, thresh1, thresh2, thresh3, thresh4, thresh5]
for i in range(6):
    plt.subplot(2, 3, i + 1), plt.imshow(images[i], cmap='gray')
    plt.title(titles[i]), plt.xticks([]), plt.yticks([])
plt.tight_layout()
plt.show()


# ### Adaptive Thresholding

# In[6]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

# path to input image is specified and
# image is loaded with imread command
image = cv2.imread('lamp.jpg')

# to convert the image in grayscale
img = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

ret, th1 = cv2.threshold(img, 160, 255, cv2.THRESH_BINARY)
th2 = cv2.adaptiveThreshold(img, 255, cv2.ADAPTIVE_THRESH_MEAN_C,
                            cv2.THRESH_BINARY, 11, 2)
th3 = cv2.adaptiveThreshold(img, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
                            cv2.THRESH_BINARY, 11, 2)

# display the output images (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
titles = ['Original', 'Binary Threshold', 'Adaptive Threshold',
          'Gaussian Adaptive Threshold']
images = [img, th1, th2, th3]
for i in range(4):
    plt.subplot(2, 2, i + 1), plt.imshow(images[i], cmap='gray')
    plt.title(titles[i]), plt.xticks([]), plt.yticks([])
plt.tight_layout()
plt.show()


# ## Activity 2 — OpenCV Template Matching

# ### Template Matching

# In[7]:


import cv2 as cv
import numpy as np
from matplotlib import pyplot as plt

img = cv.imread('headphone1.jpeg', 0)
img2 = img.copy()
template = cv.imread('logo1.jpeg', 0)
w, h = template.shape[::-1]

# All the 6 methods for comparison in a list
# Apply template Matching
res = cv.matchTemplate(img, template, eval('cv.TM_CCOEFF'))
min_val, max_val, min_loc, max_loc = cv.minMaxLoc(res)

# If the method is TM_SQDIFF or TM_SQDIFF_NORMED, take minimum
top_left = max_loc
bottom_right = (top_left[0] + w, top_left[1] + h)
cv.rectangle(img, top_left, bottom_right, 255, 2)

plt.subplot(121), plt.imshow(res, cmap='gray')
plt.title('Matching Result'), plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(img, cmap='gray')
plt.title('Detected Point'), plt.xticks([]), plt.yticks([])
plt.show()


# ### Template Matching with Multiple Objects

# In[8]:


import cv2 as cv
import numpy as np
from matplotlib import pyplot as plt

img2 = cv.imread('headphone2.jpeg', 1)  # FIX: the manual prints this filename as 'headohone2.jpeg'
img_gray = cv.imread('headphone2.jpeg', 0)
template = cv.imread('logo1.jpeg', 0)
w, h = template.shape[::-1]

res = cv.matchTemplate(img_gray, template, eval('cv.TM_CCOEFF_NORMED'))
print(res)

threshold = 0.52
loc = np.where(res >= threshold)
for pt in zip(*loc[::-1]):
    cv.rectangle(img2, pt, (pt[0] + w, pt[1] + h), (255, 0, 0), 1)

plt.subplot(121), plt.imshow(res, cmap='gray')
plt.title('Matching Result'), plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv.cvtColor(img2, cv.COLOR_BGR2RGB))
plt.title('Detected Point'), plt.xticks([]), plt.yticks([])
plt.show()


# ## Graded Lab Task

# ### Lab Task 1 — Build a face recognition system using template matching in OpenCV

# In[9]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

# face database: one template image per known person
database = {
    'Person 1': 'face_person1.jpg',
    'Person 2': 'face_person2.jpg',
}

# load the group photo to search in
group = cv2.imread('group_photo.jpg')
group_gray = cv2.cvtColor(group, cv2.COLOR_BGR2GRAY)

threshold = 0.9
recognized = []

for name, file in database.items():
    template = cv2.imread(file, 0)
    w, h = template.shape[::-1]

    res = cv2.matchTemplate(group_gray, template, cv2.TM_CCOEFF_NORMED)

    # candidate points above the threshold, best score first
    ys, xs = np.where(res >= threshold)
    candidates = sorted(((int(x), int(y)) for x, y in zip(xs, ys)),
                        key=lambda p: -res[p[1], p[0]])

    # keep one point per face (points of the same face sit next to each other)
    points = []
    for pt in candidates:
        if all(abs(pt[0] - p[0]) > w // 2 or abs(pt[1] - p[1]) > h // 2 for p in points):
            points.append(pt)

    for pt in points:
        score = res[pt[1], pt[0]]
        cv2.rectangle(group, pt, (pt[0] + w, pt[1] + h), (0, 200, 0), 3)
        cv2.putText(group, name, (pt[0], pt[1] - 10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 200, 0), 2)
        recognized.append(name)
        print(f'{name} recognized at {pt} (score {score:.3f})')

print(f'\n{len(recognized)} of {len(database)} known faces recognized in the group photo')
print('A face that is not in the database is not recognized')


# In[10]:


plt.figure(figsize=(12, 7))
plt.imshow(cv2.cvtColor(group, cv2.COLOR_BGR2RGB))
plt.title('Face Recognition Result'), plt.xticks([]), plt.yticks([])
plt.show()

