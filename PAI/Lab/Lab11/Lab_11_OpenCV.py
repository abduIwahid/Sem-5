#!/usr/bin/env python
# coding: utf-8

# # Lab 11 — OpenCV

# ## Activity 1 — Installation of OpenCV

# In[1]:


# Install OpenCV using Anaconda:
# conda install -c conda-forge opencv

# Install OpenCV via pip:
# pip install opencv-contrib-python --upgrade
# pip install opencv-python

import cv2
print(cv2.__version__)


# ## Activity 2 — Reading Image in OpenCV

# ### Reading an Image — imread()

# In[2]:


# importing the opencv module
import cv2
from matplotlib import pyplot as plt

# using imread('path') and 1 denotes read as color image
img = cv2.imread('cat.jpeg', 1)

# display the image (plt.imshow is used in place of cv2.imshow, which needs a GUI window)
plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.axis('off')
plt.show()


# ### Saving an Image — imwrite()

# In[3]:


import cv2

# read image
img = cv2.imread('cat.jpeg', 1)

# save image
# FIX: the manual prints cv2.imwrite(r'cat.jpeg', 0, img) — the correct order is imwrite(filename, img)
status = cv2.imwrite('cat_copy.jpeg', img)
print("Image written to file-system : ", status)


# ## Activity 3 — Image Resizing and Rotation

# ### Image Resizing

# In[4]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('cat.jpeg', 1)
scale = 60
width = int(img.shape[1] * scale / 100)
height = int(img.shape[0] * scale / 100)
dim = (width, height)
# resize image
resized = cv2.resize(img, dim, interpolation=cv2.INTER_AREA)

print('Resized Dimensions : ', resized.shape)

plt.imshow(cv2.cvtColor(resized, cv2.COLOR_BGR2RGB))
plt.axis('off')
plt.show()


# ### Image Rotation

# In[5]:


import cv2
from matplotlib import pyplot as plt

# read image
img = cv2.imread('cat.jpeg')
# get image height, width
(h, w) = img.shape[:2]
# calculate the center of the image
center = (w / 2, h / 2)

angle90 = 90
angle180 = 180
angle270 = 270

scale = 1.0

# Perform the counterclockwise rotation holding at the center
# 90 degrees
M = cv2.getRotationMatrix2D(center, angle90, scale)
rotated90 = cv2.warpAffine(img, M, (h, w))

# 180 degrees
M = cv2.getRotationMatrix2D(center, angle180, scale)
rotated180 = cv2.warpAffine(img, M, (w, h))

# 270 degrees
M = cv2.getRotationMatrix2D(center, angle270, scale)
rotated270 = cv2.warpAffine(img, M, (h, w))

plt.figure(figsize=(10, 8))
plt.subplot(221), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), plt.title('Original Image')
plt.xticks([]), plt.yticks([])
plt.subplot(222), plt.imshow(cv2.cvtColor(rotated90, cv2.COLOR_BGR2RGB)), plt.title('Image rotated by 90 degrees')
plt.xticks([]), plt.yticks([])
plt.subplot(223), plt.imshow(cv2.cvtColor(rotated180, cv2.COLOR_BGR2RGB)), plt.title('Image rotated by 180 degrees')
plt.xticks([]), plt.yticks([])
plt.subplot(224), plt.imshow(cv2.cvtColor(rotated270, cv2.COLOR_BGR2RGB)), plt.title('Image rotated by 270 degrees')
plt.xticks([]), plt.yticks([])
plt.show()


# ## Activity 4 — OpenCV Drawing Functions

# ### Circle

# In[6]:


import numpy as np
import cv2
from matplotlib import pyplot as plt

img = cv2.imread('cat.jpeg', 1)
cv2.circle(img, (80, 80), 55, (0, 255, 0), -1)

plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.axis('off')
plt.show()


# ### Rectangle

# In[7]:


import numpy as np
import cv2
from matplotlib import pyplot as plt

img = cv2.imread('cat.jpeg', 1)
cv2.rectangle(img, (15, 25), (200, 150), (0, 255, 255), 15)

plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
plt.axis('off')
plt.show()


# ### Canny Edge Detection

# In[8]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('cat_16x9.jpg')
edges = cv2.Canny(img, 100, 200)

plt.figure(figsize=(10, 4))
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), plt.title('Original Image')
plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(edges, cmap='gray'), plt.title('Edge Detected Image')
plt.xticks([]), plt.yticks([])
plt.show()


# ## Activity 5 — OpenCV Image Filters

# ### Box Filter

# In[9]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

# using imread('path') and 1 denotes read as color image
img = cv2.imread('baloon.jpg', 1)
# FIX: the manual's call passes img as its own output with normalize=False,
# which overwrites the input and saturates a real photo to white
img_1 = cv2.boxFilter(img, -1, (7, 7), normalize=True)

plt.figure(figsize=(10, 4))
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), plt.title('Original')
plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(img_1, cv2.COLOR_BGR2RGB)), plt.title('Box Filter')
plt.xticks([]), plt.yticks([])
plt.show()


# ### Filter2D

# In[10]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

img = cv2.imread('baloon.jpg', 1)

kernel = np.ones((5, 5), np.float32) / 25
dst = cv2.filter2D(img, -1, kernel)

plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), plt.title('Original')
plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(dst, cv2.COLOR_BGR2RGB)), plt.title('Filter2D')
plt.xticks([]), plt.yticks([])
plt.show()


# ### Image Thresholding

# In[11]:


import cv2
from matplotlib import pyplot as plt

img = cv2.imread('book1.jpg', 1)
retval, threshold = cv2.threshold(img, 62, 255, cv2.THRESH_BINARY)

plt.figure(figsize=(10, 4))
plt.subplot(121), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), plt.title('Original Image')
plt.xticks([]), plt.yticks([])
plt.subplot(122), plt.imshow(cv2.cvtColor(threshold, cv2.COLOR_BGR2RGB)), plt.title('Threshold')
plt.xticks([]), plt.yticks([])
plt.show()


# ## Activity 6 — OpenCV Contours, Erosion and Dilation

# ### Contours

# In[12]:


import numpy as np
import cv2 as cv
from matplotlib import pyplot as plt

im = cv.imread('binary.png')
imgray = cv.cvtColor(im, cv.COLOR_BGR2GRAY)
ret, thresh = cv.threshold(imgray, 127, 255, 0)
contours, hierarchy = cv.findContours(thresh, cv.RETR_TREE, cv.CHAIN_APPROX_SIMPLE)

print('Number of contours found : ', len(contours))

cv.drawContours(im, contours, -1, (0, 255, 0), 3)

plt.imshow(cv.cvtColor(im, cv.COLOR_BGR2RGB))
plt.axis('off')
plt.show()


# ### Dilation

# In[13]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

img = cv2.imread('jtp_flower.jpg', 0)

kernel = np.ones((5, 5), np.uint8)
img_erosion = cv2.erode(img, kernel, iterations=1)
img_dilation = cv2.dilate(img, kernel, iterations=1)

plt.figure(figsize=(12, 4))
plt.subplot(131), plt.imshow(img, cmap='gray'), plt.title('Input')
plt.xticks([]), plt.yticks([])
plt.subplot(132), plt.imshow(img_erosion, cmap='gray'), plt.title('Erosion')
plt.xticks([]), plt.yticks([])
plt.subplot(133), plt.imshow(img_dilation, cmap='gray'), plt.title('Dilation')
plt.xticks([]), plt.yticks([])
plt.show()


# ### Erosion

# In[14]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

img = cv2.imread('baloon.jpg', 1)
kernel = np.ones((5, 5), np.uint8)
img_erosion = cv2.erode(img, kernel, iterations=1)
img_dilation = cv2.dilate(img, kernel, iterations=1)

plt.figure(figsize=(12, 4))
plt.subplot(131), plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), plt.title('Input')
plt.xticks([]), plt.yticks([])
plt.subplot(132), plt.imshow(cv2.cvtColor(img_erosion, cv2.COLOR_BGR2RGB)), plt.title('Erosion')
plt.xticks([]), plt.yticks([])
plt.subplot(133), plt.imshow(cv2.cvtColor(img_dilation, cv2.COLOR_BGR2RGB)), plt.title('Dilation')
plt.xticks([]), plt.yticks([])
plt.show()


# ## Graded Lab Task

# ### Lab Task 1 — Apply different filters on images and analyze the results

# In[15]:


import cv2
import numpy as np
from matplotlib import pyplot as plt

img = cv2.imread('baloon.jpg', 1)

# Box filter
box = cv2.boxFilter(img, -1, (7, 7), normalize=True)

# Averaging blur
blur = cv2.blur(img, (7, 7))

# Gaussian blur
gaussian = cv2.GaussianBlur(img, (7, 7), 0)

# Median blur
median = cv2.medianBlur(img, 7)

# Bilateral filter
bilateral = cv2.bilateralFilter(img, 9, 75, 75)

# Sharpening with filter2D
kernel = np.array([[0, -1, 0],
                   [-1, 5, -1],
                   [0, -1, 0]])
sharpened = cv2.filter2D(img, -1, kernel)

titles = ['Original', 'Box Filter', 'Averaging Blur', 'Gaussian Blur',
          'Median Blur', 'Bilateral Filter', 'Sharpened (filter2D)']
images = [img, box, blur, gaussian, median, bilateral, sharpened]

plt.figure(figsize=(14, 9))
for i in range(7):
    plt.subplot(3, 3, i + 1), plt.imshow(cv2.cvtColor(images[i], cv2.COLOR_BGR2RGB)), plt.title(titles[i])
    plt.xticks([]), plt.yticks([])
plt.tight_layout()
plt.show()


# In[16]:


# Analysis: how much each filter changes the image, and how much it smooths it
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
base_lap = cv2.Laplacian(gray, cv2.CV_64F).var()

print('Filter             Mean |difference|   Edge strength (Laplacian variance)')
for title, filtered in zip(titles[1:], images[1:]):
    diff = np.mean(cv2.absdiff(img, filtered))
    lap = cv2.Laplacian(cv2.cvtColor(filtered, cv2.COLOR_BGR2GRAY), cv2.CV_64F).var()
    print(f'{title:<18} {diff:>10.2f}          {lap:>10.2f}')
print(f'{"Original":<18} {"0.00":>10}          {base_lap:>10.2f}')

