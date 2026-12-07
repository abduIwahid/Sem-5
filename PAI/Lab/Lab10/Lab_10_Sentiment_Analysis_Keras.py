# Lab 10 - Sentiment Analysis using Keras (solved)
# Run from the folder that contains the dataset/ folder:  python Lab_10_Sentiment_Analysis_Keras.py

# Lab 10 — Sentiment Analysis using Keras

# Setup

import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'  # keep the notebook output clean of TensorFlow log lines
import warnings
warnings.filterwarnings('ignore')         # hide library deprecation warnings in the output
import nltk
nltk.download('stopwords', quiet=True)
print('setup ok')

# ---

# Activity 1: load and clean a single document
import string  # FIX: manual prints "import string library"
from nltk.corpus import stopwords

def load_doc(filename):
    """Function to load doc into memory."""
    # open the file as read only
    file = open(filename, 'r')
    # read all text
    text = file.read()
    # close the file
    file.close()
    return text

def clean_doc(doc):
    """Turn a doc into clean tokens."""
    # split into tokens by white space
    tokens = doc.split()
    # remove punctuation from each token
    table = str.maketrans('', '', string.punctuation)
    tokens = [w.translate(table) for w in tokens]
    # remove remaining tokens that are not alphabetic
    tokens = [word for word in tokens if word.isalpha()]  # FIX: manual prints "for word in tokens in word.isalpha()"
    # filter out stop words
    stop_words = set(stopwords.words('english'))
    tokens = [w for w in tokens if not w in stop_words]
    # filter out short tokens
    tokens = [word for word in tokens if len(word) > 1]
    return tokens

# load a single document from the dataset to test the functions
filename = 'dataset/txt_sentoken/pos/cv000_29590.txt'
text = load_doc(filename)
tokens = clean_doc(text)
print(tokens)

# ---

# Activity 2: build the vocabulary from all training documents
from os import listdir
from collections import Counter

def add_doc_to_vocab(filename, vocab):
    """Load doc and add its tokens to the vocab counter."""
    doc = load_doc(filename)
    tokens = clean_doc(doc)
    # update counts
    vocab.update(tokens)

def process_docs_vocab(directory, vocab, is_train):
    """Walk through all files in a folder and add them to the vocab."""
    for filename in listdir(directory):
        # skip any reviews in the test set
        if is_train and filename.startswith('cv9'):
            continue
        if not is_train and not filename.startswith('cv9'):
            continue
        # create the full path of the file to open
        path = directory + '/' + filename
        # add doc to vocab
        add_doc_to_vocab(path, vocab)

# define vocab
vocab = Counter()
# add all docs to vocab
process_docs_vocab('dataset/txt_sentoken/neg', vocab, True)
process_docs_vocab('dataset/txt_sentoken/pos', vocab, True)
# print the size of the vocab
print(len(vocab))
# print the top words in the vocab
print(vocab.most_common(50))

# Save the vocabulary to vocab.txt
def save_list(lines, filename):
    # convert lines to a single blob of text
    data = '\n'.join(lines)
    # open file
    file = open(filename, 'w')
    # write text
    file.write(data)
    # close file
    file.close()

# FIX: the manual saves `tokens` (only the last document's words) here.
# The vocabulary file must contain the words of the whole vocabulary.
# Keep only words that occur at least 2 times in the training data:
min_occurrence = 2
vocab_words = [word for word, count in vocab.items() if count >= min_occurrence]
print('Words kept in vocab.txt (occurrence >= %d): %d' % (min_occurrence, len(vocab_words)))
save_list(vocab_words, 'vocab.txt')
print('saved vocab.txt')

# ---

# Activity 3: prepare encoded, padded train/test data
from string import punctuation
from numpy import array
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences

def clean_doc_vocab(doc, vocab):
    """Updated clean_doc: keep only tokens that are in the vocabulary."""
    # split into tokens by white space
    tokens = doc.split()
    # remove punctuation from each token
    table = str.maketrans('', '', punctuation)
    tokens = [w.translate(table) for w in tokens]
    # filter out tokens not in vocab
    tokens = [w for w in tokens if w in vocab]
    tokens = ' '.join(tokens)
    return tokens

def process_docs(directory, vocab, is_train):
    """Load all docs in a directory and return them as cleaned strings."""
    documents = list()
    for filename in listdir(directory):
        # skip any reviews in the test set
        if is_train and filename.startswith('cv9'):
            continue
        if not is_train and not filename.startswith('cv9'):
            continue
        # create the full path of the file to open
        path = directory + '/' + filename
        # load the doc
        doc = load_doc(path)
        # clean doc
        tokens = clean_doc_vocab(doc, vocab)
        # add to list
        documents.append(tokens)
    return documents

# load the vocabulary
vocab_filename = 'vocab.txt'
vocab_set = load_doc(vocab_filename)
vocab_set = vocab_set.split()
vocab_set = set(vocab_set)
print('vocabulary words loaded:', len(vocab_set))

# load all training reviews (True = training reviews)
positive_docs = process_docs('dataset/txt_sentoken/pos', vocab_set, True)
negative_docs = process_docs('dataset/txt_sentoken/neg', vocab_set, True)
train_docs = negative_docs + positive_docs

# create the tokenizer and fit it on the training documents
tokenizer = Tokenizer()
tokenizer.fit_on_texts(train_docs)
# sequence encode
encoded_docs = tokenizer.texts_to_sequences(train_docs)
# pad sequences to the length of the longest review
max_length = max([len(s.split()) for s in train_docs])
print('max review length (words):', max_length)
Xtrain = pad_sequences(encoded_docs, maxlen=max_length, padding='post')
# define training labels: '0' for negative review, '1' for positive review
ytrain = array([0 for _ in range(900)] + [1 for _ in range(900)])

# load all test reviews (False = test set)
positive_docs = process_docs('dataset/txt_sentoken/pos', vocab_set, False)
negative_docs = process_docs('dataset/txt_sentoken/neg', vocab_set, False)
test_docs = negative_docs + positive_docs
# sequence encode and pad the test dataset
encoded_docs = tokenizer.texts_to_sequences(test_docs)
Xtest = pad_sequences(encoded_docs, maxlen=max_length, padding='post')
# define test labels
ytest = array([0 for _ in range(100)] + [1 for _ in range(100)])

# define vocabulary size (largest integer value + 1)
vocab_size = len(tokenizer.word_index) + 1
print('Vocabulary Size: %d' % vocab_size)
print('Train shape:', Xtrain.shape, ' Test shape:', Xtest.shape)

# ---

# Activity 4: define, compile, train and evaluate the model
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Flatten, Embedding, Conv1D, MaxPooling1D

tf.keras.utils.set_random_seed(42)  # reproducible results

def build_model(vocab_size, max_length, filters=32, kernel_size=8,
                extra_dense=False, optimizer='adam'):
    """The Lab 10 CNN. The extra arguments exist only so Lab Task 2 can
    change one thing at a time; with the defaults this is exactly the
    model defined in the manual."""
    model = Sequential()
    model.add(Embedding(vocab_size, 100, input_length=max_length))
    model.add(Conv1D(filters=filters, kernel_size=kernel_size, activation='relu'))
    model.add(MaxPooling1D(pool_size=2))
    model.add(Flatten())
    model.add(Dense(10, activation='relu'))
    if extra_dense:
        model.add(Dense(10, activation='relu'))
    model.add(Dense(1, activation='sigmoid'))
    model.compile(loss='binary_crossentropy', optimizer=optimizer, metrics=['accuracy'])
    return model

# define model
model = build_model(vocab_size, max_length)
print(model.summary())

# fit network
model.fit(Xtrain, ytrain, epochs=10, verbose=2)
# evaluate
loss, acc = model.evaluate(Xtest, ytest, verbose=0)
print('Test Accuracy: %f' % (acc * 100))
BASELINE_ACC = acc * 100

# Predicting sentiment for brand-new reviews with the trained model
def predict_sentiment(review, tokenizer, vocab_set, model, max_length):
    # clean the review exactly like the training data
    tokens = clean_doc_vocab(review, vocab_set)
    # encode and pad
    encoded = tokenizer.texts_to_sequences([tokens])
    padded = pad_sequences(encoded, maxlen=max_length, padding='post')
    # predict: probability of the positive class
    prob = float(model.predict(padded, verbose=0)[0][0])
    label = 'POSITIVE' if prob >= 0.5 else 'NEGATIVE'
    return label, prob

samples = [
    'The movie was absolutely wonderful, brilliant acting and a beautiful story. I loved every minute of it.',
    'A complete waste of time. The plot was boring, the acting was terrible and I left the cinema early.',
]
for s in samples:
    label, prob = predict_sentiment(s, tokenizer, vocab_set, model, max_length)
    print('%-9s (positive probability %.3f)  %s' % (label, prob, s[:60] + '...'))

# ---

# Activity 5: HuggingFace transformers pipeline
# (first run downloads the pre-trained model, about 260 MB)
from transformers import pipeline

classifier = pipeline('sentiment-analysis')
print(classifier('I loved Star Wars so much!'))
print(classifier('The food was cold and the service was painfully slow.'))
print(classifier('The first half was dull, but the ending was absolutely brilliant.'))

# ---

# Lab Task 1: the Lab 10 pipeline + model on the IMDb dataset
def load_folder(directory):
    """Load every .txt file of a folder as a list of raw documents."""
    docs = []
    for filename in sorted(listdir(directory)):
        docs.append(load_doc(directory + '/' + filename))
    return docs

# --- load the IMDb subset (900/900 train, 100/100 test) ---
imdb_train_neg_raw = load_folder('dataset/imdb/train/neg')
imdb_train_pos_raw = load_folder('dataset/imdb/train/pos')
imdb_test_neg_raw  = load_folder('dataset/imdb/test/neg')
imdb_test_pos_raw  = load_folder('dataset/imdb/test/pos')
print('IMDb train: %d neg + %d pos | test: %d neg + %d pos' % (
    len(imdb_train_neg_raw), len(imdb_train_pos_raw),
    len(imdb_test_neg_raw), len(imdb_test_pos_raw)))

# --- build the IMDb vocabulary from the training reviews only (Activity 2 method) ---
imdb_vocab = Counter()
for doc in imdb_train_neg_raw + imdb_train_pos_raw:
    imdb_vocab.update(clean_doc(doc))
imdb_vocab_set = set(w for w, c in imdb_vocab.items() if c >= 2)
print('IMDb vocabulary (occurrence >= 2):', len(imdb_vocab_set))

# --- clean with the vocabulary filter (Activity 3 method) ---
imdb_train_docs = [clean_doc_vocab(d, imdb_vocab_set) for d in imdb_train_neg_raw + imdb_train_pos_raw]
imdb_test_docs  = [clean_doc_vocab(d, imdb_vocab_set) for d in imdb_test_neg_raw + imdb_test_pos_raw]

imdb_tokenizer = Tokenizer()
imdb_tokenizer.fit_on_texts(imdb_train_docs)
imdb_max_length = max(len(s.split()) for s in imdb_train_docs)
print('IMDb max review length (words):', imdb_max_length)

Xtrain_imdb = pad_sequences(imdb_tokenizer.texts_to_sequences(imdb_train_docs),
                            maxlen=imdb_max_length, padding='post')
Xtest_imdb = pad_sequences(imdb_tokenizer.texts_to_sequences(imdb_test_docs),
                           maxlen=imdb_max_length, padding='post')
ytrain_imdb = array([0 for _ in range(900)] + [1 for _ in range(900)])
ytest_imdb = array([0 for _ in range(100)] + [1 for _ in range(100)])
imdb_vocab_size = len(imdb_tokenizer.word_index) + 1
print('IMDb Vocabulary Size: %d' % imdb_vocab_size)

# Lab Task 1: train the SAME model architecture on IMDb and evaluate
imdb_model = build_model(imdb_vocab_size, imdb_max_length)
imdb_model.fit(Xtrain_imdb, ytrain_imdb, epochs=10, verbose=2)
loss_i, acc_i = imdb_model.evaluate(Xtest_imdb, ytest_imdb, verbose=0)
print('IMDb Test Accuracy: %f' % (acc_i * 100))
TASK1_ACC = acc_i * 100

# ---

# Lab Task 2: one change at a time, everything else identical to Activity 4
def train_and_eval(tag, epochs=10, **kwargs):
    m = build_model(vocab_size, max_length, **kwargs)
    m.fit(Xtrain, ytrain, epochs=epochs, verbose=0)
    _, a = m.evaluate(Xtest, ytest, verbose=0)
    print('%-38s Test Accuracy: %.2f%%' % (tag, a * 100))
    return a * 100

results = []
results.append(('Baseline (Activity 4 model)', BASELINE_ACC))
# (a) change the number of filters and the kernel size: 32 -> 64 filters, 8 -> 5 kernel
results.append(('Filters 64, kernel size 5', train_and_eval('filters=64, kernel=5', filters=64, kernel_size=5)))
# (b) add one extra dense layer
results.append(('Extra Dense(10) layer added', train_and_eval('extra dense layer', extra_dense=True)))
# (c) change the optimizer: adam -> rmsprop
results.append(("Optimizer 'rmsprop'", train_and_eval("optimizer='rmsprop'", optimizer='rmsprop')))
# (d) change the number of epochs: 10 -> 20
results.append(('Epochs 20', train_and_eval('epochs=20', epochs=20)))

print()
print('%-38s %s' % ('Configuration', 'Test Accuracy'))
print('-' * 56)
for name, a in results:
    print('%-38s %.2f%%' % (name, a))

# Results (this run — real outputs from the executed notebook)

# Conclusion
